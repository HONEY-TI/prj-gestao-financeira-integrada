import os
import sqlite3
import uuid
from datetime import date, datetime, time
from decimal import Decimal

import pyodbc

SERVER   = os.getenv("MSSQL_SERVER", "localhost,1433")
USER     = os.getenv("MSSQL_USER", "sa")
PASSWORD = os.getenv("MSSQL_PASSWORD", "")
MSSQL_DB = os.getenv("MSSQL_DB", "GestaoDB")
SCHEMA   = os.getenv("MSSQL_SCHEMA", "dbo")
OUT_PATH = os.getenv("SQLITE_OUT", "/app/migra/data/GestaoDB.db")
BATCH    = 1000

# O sqlite3 não aceita esses tipos nativamente
sqlite3.register_adapter(Decimal,  str)           # preserva a precisão
sqlite3.register_adapter(datetime, lambda v: v.isoformat(sep=" "))
sqlite3.register_adapter(date,     lambda v: v.isoformat())
sqlite3.register_adapter(time,     lambda v: v.isoformat())
sqlite3.register_adapter(uuid.UUID, str)

conn_str = (
    "DRIVER={ODBC Driver 18 for SQL Server};"
    f"SERVER={SERVER};DATABASE={MSSQL_DB};UID={USER};PWD={PASSWORD};"
    "TrustServerCertificate=yes;"
)

def q(name):
    return '"' + name.replace('"', '""') + '"'

def map_type(t):
    t = t.lower()
    if t in ("tinyint", "smallint", "int", "bigint", "bit"):
        return "INTEGER"
    if t in ("decimal", "numeric", "money", "smallmoney"):
        return "NUMERIC"
    if t in ("float", "real"):
        return "REAL"
    if t in ("binary", "varbinary", "image", "timestamp", "rowversion"):
        return "BLOB"
    return "TEXT"   # char, varchar, nvarchar, text, date*, time, uniqueidentifier, xml...

ACTIONS = {0: "NO ACTION", 1: "CASCADE", 2: "SET NULL", 3: "SET DEFAULT"}

ms = pyodbc.connect(conn_str)
cur = ms.cursor()

if os.path.exists(OUT_PATH):
    os.remove(OUT_PATH)
lite = sqlite3.connect(OUT_PATH)

cur.execute("""
    SELECT t.name FROM sys.tables t
    JOIN sys.schemas s ON s.schema_id = t.schema_id
    WHERE s.name = ? AND t.is_ms_shipped = 0
    ORDER BY t.name""", SCHEMA)
tables = [r[0] for r in cur.fetchall()]

for t in tables:
    full = f"{SCHEMA}.{t}"

    cur.execute("""
        SELECT c.name, ty.name, c.is_nullable, c.is_identity
        FROM sys.columns c
        JOIN sys.types ty ON ty.user_type_id = c.system_type_id
        WHERE c.object_id = OBJECT_ID(?)
        ORDER BY c.column_id""", full)
    cols = cur.fetchall()

    cur.execute("""
        SELECT col.name
        FROM sys.indexes i
        JOIN sys.index_columns ic ON ic.object_id = i.object_id AND ic.index_id = i.index_id
        JOIN sys.columns col ON col.object_id = ic.object_id AND col.column_id = ic.column_id
        WHERE i.is_primary_key = 1 AND i.object_id = OBJECT_ID(?)
        ORDER BY ic.key_ordinal""", full)
    pks = [r[0] for r in cur.fetchall()]

    cur.execute("""
        SELECT fk.object_id, OBJECT_NAME(fk.referenced_object_id),
               pc.name, rc.name, fk.delete_referential_action
        FROM sys.foreign_keys fk
        JOIN sys.foreign_key_columns fkc ON fkc.constraint_object_id = fk.object_id
        JOIN sys.columns pc ON pc.object_id = fkc.parent_object_id
                           AND pc.column_id = fkc.parent_column_id
        JOIN sys.columns rc ON rc.object_id = fkc.referenced_object_id
                           AND rc.column_id = fkc.referenced_column_id
        WHERE fk.parent_object_id = OBJECT_ID(?)
        ORDER BY fk.object_id, fkc.constraint_column_id""", full)
    fks = {}
    for fid, ref, loc, rem, act in cur.fetchall():
        fks.setdefault(fid, {"ref": ref, "loc": [], "rem": [], "act": act})
        fks[fid]["loc"].append(loc)
        fks[fid]["rem"].append(rem)

    # Monta o CREATE TABLE
    defs = []
    ident_pk = len(pks) == 1 and any(c[0] == pks[0] and c[3] for c in cols)
    for name, typ, nullable, is_ident in cols:
        if ident_pk and name == pks[0]:
            defs.append(f"{q(name)} INTEGER PRIMARY KEY AUTOINCREMENT")
        else:
            defs.append(f"{q(name)} {map_type(typ)}{'' if nullable else ' NOT NULL'}")
    if pks and not ident_pk:
        defs.append(f"PRIMARY KEY ({', '.join(q(p) for p in pks)})")
    for fk in fks.values():
        defs.append(
            f"FOREIGN KEY ({', '.join(q(c) for c in fk['loc'])}) "
            f"REFERENCES {q(fk['ref'])} ({', '.join(q(c) for c in fk['rem'])}) "
            f"ON DELETE {ACTIONS.get(fk['act'], 'NO ACTION')}")
    lite.execute(f"CREATE TABLE {q(t)} (\n  " + ",\n  ".join(defs) + "\n)")

    # Copia os dados
    names = [c[0] for c in cols]
    cur.execute(f"SELECT {', '.join('[' + n + ']' for n in names)} FROM [{SCHEMA}].[{t}]")
    insert = (f"INSERT INTO {q(t)} ({', '.join(q(n) for n in names)}) "
              f"VALUES ({', '.join('?' for _ in names)})")
    total = 0
    while True:
        rows = cur.fetchmany(BATCH)
        if not rows:
            break
        lite.executemany(insert, [tuple(r) for r in rows])
        total += len(rows)
    lite.commit()
    print(f"{t}: {total} linhas")

lite.execute("PRAGMA foreign_keys = ON")
problemas = lite.execute("PRAGMA foreign_key_check").fetchall()
if problemas:
    print(f"Atenção: {len(problemas)} violações de chave estrangeira.")
lite.close()
ms.close()
print(f"Exportação concluída: {OUT_PATH}")