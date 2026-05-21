import bcrypt
import sqlite3
from jose import jwt
from datetime import datetime, timedelta

from db import get_connection


SECRET_KEY = "mysecretkey"
ALGORITHM = "HS256"
TOKEN_DURATION_MINUTES = 60


def register_user(name, password, address=None):

    conn = get_connection()
    cursor = conn.cursor()

    try:
        hashed_password = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        )

        cursor.execute("""
            INSERT INTO users (name, password, address)
            VALUES (?, ?, ?)
        """, (name, hashed_password, address))

        conn.commit()
        return True

    except sqlite3.IntegrityError:
        print("User already exists")
        return False

    except Exception as error:
        print("REGISTER ERROR:", repr(error))
        return False

    finally:
        conn.close()


def create_access_token(data):

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(minutes=TOKEN_DURATION_MINUTES)

    to_encode.update({"exp": expire})

    return jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


def verify_token(token):

    try:
        return jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

    except Exception as error:
        print("TOKEN ERROR:", error)
        return None


def login_user(name, password):

    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("""
            SELECT id, name, password
            FROM users
            WHERE name = ?
        """, (name,))

        result = cursor.fetchone()

        if not result:
            return None

        user_id = result[0]
        stored_password = result[2]

        if isinstance(stored_password, memoryview):
            stored_password = stored_password.tobytes()

        if isinstance(stored_password, str):
            stored_password = stored_password.encode("utf-8")

        if not bcrypt.checkpw(
            password.encode("utf-8"),
            stored_password
        ):
            return None

        # FIX CLAVE: SIEMPRE ID COMO STRING
        return create_access_token({
            "sub": str(user_id)
        })

    except Exception as error:
        print("LOGIN ERROR:", repr(error))
        return None

    finally:
        conn.close()


def get_users():

    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("""
            SELECT id, name, address, level, xp, coins
            FROM users
        """)

        rows = cursor.fetchall()

        return [
            {
                "id": r[0],
                "name": r[1],
                "address": r[2],
                "level": r[3],
                "xp": r[4],
                "coins": r[5]
            }
            for r in rows
        ]

    except Exception as error:
        print("GET USERS ERROR:", repr(error))
        return []

    finally:
        conn.close()