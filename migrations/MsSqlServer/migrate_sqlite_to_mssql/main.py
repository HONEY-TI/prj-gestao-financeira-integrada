# migrar_sqlite_para_mssql.py
import sqlite3
import re
import pyodbc
import os 

SQLITE_PATH = os.getenv("SQLITE_PATH", "GestaoDB.db")
MSSQL_DB    = os.getenv("MSSQL_DB", "GestaoDB")
SERVER      = os.getenv("MSSQL_SERVER", "localhost,1433")
USER        = os.getenv("MSSQL_USER", "sa")
PASSWORD    = os.getenv("MSSQL_PASSWORD", "")
BATCH       = 1000

BASE = (
    "DRIVER={ODBC Driver 18 for SQL Server};"
    f"SERVER={SERVER};UID={USER};PWD={PASSWORD};TrustServerCertificate=yes;"
)

def q(name):  # quote de identificador
    return "[" + name.replace("]", "]]") + "]"

def map_type(decl, is_pk):
    t = (decl or "").upper()
    if "INT" in t:
        return "BIGINT"
    if "BOOL" in t:
        return "BIT"
    if any(x in t for x in ("CHAR", "CLOB", "TEXT")):
        return "NVARCHAR(450)" if is_pk else "NVARCHAR(MAX)"
    if "BLOB" in t:
        return "VARBINARY(MAX)"
    if any(x in t for x in ("REAL", "FLOA", "DOUB")):
        return "FLOAT"
    if "DECIMAL" in t or "NUMERIC" in t:
        m = re.search(r"\((\d+)\s*,\s*(\d+)\)", t)
        return f"DECIMAL({m.group(1)},{m.group(2)})" if m else "DECIMAL(18,2)"
    if "DATETIME" in t or "TIMESTAMP" in t:
        return "DATETIME2"
    if "DATE" in t:
        return "DATE"
    if "TIME" in t:
        return "TIME"
    return "NVARCHAR(450)" if is_pk else "NVARCHAR(MAX)"

# 1) Cria o banco
master = pyodbc.connect(BASE + "DATABASE=master;", autocommit=True)
master.execute(f"IF DB_ID(N'{MSSQL_DB}') IS NULL CREATE DATABASE {q(MSSQL_DB)} "
               "COLLATE SQL_Latin1_General_CP1_CI_AS")
master.close()

ms  = pyodbc.connect(BASE + f"DATABASE={MSSQL_DB};", autocommit=False)
cur = ms.cursor()
cur.fast_executemany = True

lite = sqlite3.connect(SQLITE_PATH)
lite.row_factory = sqlite3.Row

tables = [r["name"] for r in lite.execute(
    "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'")]

pk_info = {}

# 2) Cria as tabelas (sem FKs)
for t in tables:
    cols = lite.execute(f"PRAGMA table_info({q(t)})").fetchall()
    pks = [c["name"] for c in sorted((c for c in cols if c["pk"]), key=lambda c: c["pk"])]
    pk_info[t] = pks
    defs = []
    for c in cols:
        is_pk = c["name"] in pks
        typ = map_type(c["type"], is_pk)
        identity = (len(pks) == 1 and is_pk and (c["type"] or "").upper() == "INTEGER")
        line = f"{q(c['name'])} {typ}"
        if identity:
            line += " IDENTITY(1,1)"
        if c["notnull"] or is_pk:
            line += " NOT NULL"
        defs.append(line)
    if pks:
        defs.append(f"CONSTRAINT {q('PK_' + t)} PRIMARY KEY ({', '.join(q(p) for p in pks)})")
    cur.execute(f"IF OBJECT_ID(N'{t}', 'U') IS NOT NULL DROP TABLE {q(t)}")
    cur.execute(f"CREATE TABLE {q(t)} (\n  " + ",\n  ".join(defs) + "\n)")
ms.commit()

# 3) Copia os dados
for t in tables:
    cols = lite.execute(f"PRAGMA table_info({q(t)})").fetchall()
    names = [c["name"] for c in cols]
    pks = pk_info[t]
    has_identity = any(
        len(pks) == 1 and c["name"] == pks[0] and (c["type"] or "").upper() == "INTEGER"
        for c in cols)

    rows = lite.execute(f"SELECT {', '.join(q(n) for n in names)} FROM {q(t)}")
    sql = (f"INSERT INTO {q(t)} ({', '.join(q(n) for n in names)}) "
           f"VALUES ({', '.join('?' for _ in names)})")

    if has_identity:
        cur.execute(f"SET IDENTITY_INSERT {q(t)} ON")
    total = 0
    while True:
        chunk = rows.fetchmany(BATCH)
        if not chunk:
            break
        cur.executemany(sql, [tuple(r) for r in chunk])
        total += len(chunk)
    if has_identity:
        cur.execute(f"SET IDENTITY_INSERT {q(t)} OFF")
    ms.commit()
    print(f"{t}: {total} linhas")

# 4) Recria as chaves estrangeiras
for t in tables:
    fks = lite.execute(f"PRAGMA foreign_key_list({q(t)})").fetchall()
    groups = {}
    for fk in fks:
        groups.setdefault(fk["id"], []).append(fk)
    for fid, items in groups.items():
        items.sort(key=lambda r: r["seq"])
        ref = items[0]["table"]
        local = [i["from"] for i in items]
        remote = [i["to"] or pk_info.get(ref, [None])[idx] for idx, i in enumerate(items)]
        name = f"FK_{t}_{ref}_{fid}"
        cur.execute(
            f"ALTER TABLE {q(t)} ADD CONSTRAINT {q(name)} FOREIGN KEY "
            f"({', '.join(q(c) for c in local)}) REFERENCES {q(ref)} "
            f"({', '.join(q(c) for c in remote)})")
ms.commit()
print("Migração concluída.")