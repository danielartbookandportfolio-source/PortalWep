import sqlite3
import os


# -------------------------
# BASE DIR (EVITA ERRORES DE RUTA)
# -------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "users.db")
SCHEMA_PATH = os.path.join(BASE_DIR, "static", "data", "schema.sql")


# -------------------------
# GET CONNECTION
# -------------------------
def get_connection():

    conn = sqlite3.connect(
        DB_PATH,
        check_same_thread=False
    )

    return conn


# -------------------------
# INIT DB (USANDO SCHEMA.SQL)
# -------------------------
def init_db():

    conn = get_connection()
    cursor = conn.cursor()

    # leer schema.sql
    with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
        schema = f.read()

    # ejecutar todo el schema
    cursor.executescript(schema)

    conn.commit()
    conn.close()

    print("Database ready en:", DB_PATH)