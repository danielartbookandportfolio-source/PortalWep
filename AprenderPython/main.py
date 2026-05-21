from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from contextlib import asynccontextmanager
from pydantic import BaseModel

from store import router as store_router

from db import get_connection, init_db
from service import (
    register_user,
    login_user,
    get_users,
    verify_token
)

# =========================
# MODELO
# =========================
class AuthRequest(BaseModel):
    name: str
    password: str


# =========================
# LIFESPAN
# =========================
@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Iniciando servidor...")
    init_db()
    print("Base de datos inicializada")
    yield
    print("Cerrando servidor...")


# =========================
# APP
# =========================
app = FastAPI(lifespan=lifespan)

app.include_router(store_router)


# =========================
# CORS
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# STATIC
# =========================
app.mount("/static", StaticFiles(directory="static"), name="static")


# =========================
# PAGES
# =========================
@app.get("/")
def home():
    return FileResponse("static/index.html")


@app.get("/login-page")
def login_page():
    return FileResponse("static/login.html")


@app.get("/userAccount.html")
def user_account():
    return FileResponse("static/userAccount.html")


@app.get("/inGame.html")
def in_game():
    return FileResponse("static/inGame.html")


@app.get("/store.html")
def store_page():
    return FileResponse("static/store.html")


# =========================
# REGISTER
# =========================
@app.post("/register")
def register(data: AuthRequest):
    success = register_user(data.name, data.password, None)

    if success:
        return {"message": "Usuario creado"}

    raise HTTPException(status_code=400, detail="Error creando usuario")


# =========================
# LOGIN
# =========================
@app.post("/login")
def login(data: AuthRequest):
    token = login_user(data.name, data.password)

    if token:
        return {"access_token": token}

    raise HTTPException(status_code=401, detail="Datos incorrectos")


# =========================
# PROFILE
# =========================
@app.get("/profile")
def profile(authorization: str = Header(None)):

    if not authorization:
        raise HTTPException(status_code=401, detail="No token")

    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Token invalido")

    token = authorization.replace("Bearer ", "")
    payload = verify_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Token invalido")

    user_id = payload.get("sub")

    if user_id is None:
        raise HTTPException(status_code=401, detail="Token sin sub")

    user_id = int(user_id)

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, name, level, xp, coins
        FROM users
        WHERE id = ?
    """, (user_id,))

    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    return {
        "id": row[0],
        "name": row[1],
        "level": row[2],
        "xp": row[3],
        "coins": row[4]
    }


# =========================
# GAME PROFILE
# =========================
@app.get("/game-profile")
def game_profile(authorization: str = Header(None)):

    if not authorization:
        raise HTTPException(status_code=401, detail="No token")

    token = authorization.replace("Bearer ", "")
    payload = verify_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Token invalido")

    user_id = int(payload["sub"])

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT name, level, xp, coins
        FROM users
        WHERE id = ?
    """, (user_id,))

    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    return {
        "name": row[0],
        "level": row[1],
        "xp": row[2],
        "coins": row[3]
    }


# =========================
# USERS DEBUG
# =========================
@app.get("/users")
def users():
    return get_users()