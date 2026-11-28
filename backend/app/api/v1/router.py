from fastapi import APIRouter

from app.api.v1.endpoints import productos, solicitudes_instalacion

api_router = APIRouter()
api_router.include_router(productos.router, prefix="/productos", tags=["productos"])
api_router.include_router(
    solicitudes_instalacion.router,
    prefix="/solicitudes-instalacion",
    tags=["solicitudes-instalacion"],
)
