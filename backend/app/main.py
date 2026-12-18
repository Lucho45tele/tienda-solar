import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router

app = FastAPI(title="Tienda Solar API", version="0.1.0")

# Orígenes permitidos: se leen de la variable de entorno BACKEND_CORS_ORIGINS
# (lista separada por comas). Si no existe, se usa solo localhost para desarrollo.
_raw_origins = os.getenv(
    "BACKEND_CORS_ORIGINS",
    "http://localhost:5173",
)
allowed_origins = [o.strip() for o in _raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


@app.get("/")
def root():
    return {"status": "ok", "service": "tienda-solar-api"}