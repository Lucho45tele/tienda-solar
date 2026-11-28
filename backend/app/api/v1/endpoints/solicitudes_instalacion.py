from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.solicitud_instalacion import SolicitudInstalacion
from app.schemas.solicitud_instalacion import (
    SolicitudInstalacionCreate,
    SolicitudInstalacionOut,
)

router = APIRouter()


@router.post("", response_model=SolicitudInstalacionOut, status_code=status.HTTP_201_CREATED)
def crear_solicitud(
    payload: SolicitudInstalacionCreate,
    db: Session = Depends(get_db),
):
    solicitud = SolicitudInstalacion(**payload.model_dump())
    db.add(solicitud)
    db.commit()
    db.refresh(solicitud)
    return solicitud


@router.get("", response_model=list[SolicitudInstalacionOut])
def listar_solicitudes(db: Session = Depends(get_db)):
    return (
        db.query(SolicitudInstalacion)
        .order_by(SolicitudInstalacion.created_at.desc())
        .all()
    )
