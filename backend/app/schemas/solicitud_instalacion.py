from datetime import datetime
from decimal import Decimal
from pydantic import BaseModel, ConfigDict

class SolicitudInstalacionCreate(BaseModel):
    nombre: str
    email: str
    telefono: str
    direccion: str
    ciudad: str
    tipo_instalacion: str
    consumo_mensual_kwh: Decimal | None = None
    tipo_techo: str | None = None
    mensaje: str | None = None

class SolicitudEstadoUpdate(BaseModel):
    estado: str

class SolicitudInstalacionOut(SolicitudInstalacionCreate):
    id: int
    estado: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
