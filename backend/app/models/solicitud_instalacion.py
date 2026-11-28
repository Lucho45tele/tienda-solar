from datetime import datetime

from sqlalchemy import DateTime, Numeric, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class SolicitudInstalacion(Base):
    __tablename__ = "solicitudes_instalacion"

    id: Mapped[int] = mapped_column(primary_key=True)
    nombre: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(120), nullable=False)
    telefono: Mapped[str] = mapped_column(String(40), nullable=False)
    direccion: Mapped[str] = mapped_column(String(200), nullable=False)
    ciudad: Mapped[str] = mapped_column(String(100), nullable=False)
    tipo_instalacion: Mapped[str] = mapped_column(String(40), nullable=False)
    consumo_mensual_kwh: Mapped[float | None] = mapped_column(Numeric(10, 2), nullable=True)
    tipo_techo: Mapped[str | None] = mapped_column(String(60), nullable=True)
    mensaje: Mapped[str | None] = mapped_column(Text, nullable=True)
    estado: Mapped[str] = mapped_column(String(30), nullable=False, server_default="pendiente")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
