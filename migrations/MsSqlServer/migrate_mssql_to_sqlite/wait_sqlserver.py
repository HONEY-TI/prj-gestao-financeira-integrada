import os
import sys
import time
import pyodbc

SERVER   = os.getenv("MSSQL_SERVER", "sqlserver,1433")
USER     = os.getenv("MSSQL_USER", "sa")
PASSWORD = os.getenv("MSSQL_PASSWORD", "")
TIMEOUT  = int(os.getenv("WAIT_TIMEOUT", "300"))   # segundos
INTERVAL = int(os.getenv("WAIT_INTERVAL", "5"))

conn_str = (
    "DRIVER={ODBC Driver 18 for SQL Server};"
    f"SERVER={SERVER};UID={USER};PWD={PASSWORD};"
    "DATABASE=master;TrustServerCertificate=yes;Connection Timeout=5;"
)

inicio = time.time()
tentativa = 0
while True:
    tentativa += 1
    try:
        pyodbc.connect(conn_str).close()
        print(f"SQL Server pronto em {SERVER} (tentativa {tentativa}).")
        sys.exit(0)
    except pyodbc.Error as e:
        if time.time() - inicio > TIMEOUT:
            print(f"Timeout após {TIMEOUT}s esperando {SERVER}: {e}")
            sys.exit(1)
        print(f"Aguardando {SERVER}... (tentativa {tentativa})")
        time.sleep(INTERVAL)