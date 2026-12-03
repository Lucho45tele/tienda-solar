from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.solicitud_instalacion import SolicitudInstalacion
from app.schemas.solicitud_instalacion import (
    SolicitudInstalacionCreate,
    SolicitudInstalacionOut,
    SolicitudEstadoUpdate,
)

router = APIRouter()

ESTADOS_VALIDOS = {"pendiente", "en_proceso", "completada", "cancelada"}

@router.post("", response_model=SolicitudInstalacionOut, status_code=status.HTTP_201_CREATED)
def crear_solicitud(payload: SolicitudInstalacionCreate, db: Session = Depends(get_db)):
    solicitud = SolicitudInstalacion(**payload.model_dump())
    db.add(solicitud)
    db.commit()
    db.refresh(solicitud)
    return solicitud

@router.get("", response_model=list[SolicitudInstalacionOut])
def listar_solicitudes(db: Session = Depends(get_db)):
    return db.query(SolicitudInstalacion).order_by(SolicitudInstalacion.created_at.desc()).all()

@router.patch("/{solicitud_id}/estado", response_model=SolicitudInstalacionOut)
def actualizar_estado(solicitud_id: int, payload: SolicitudEstadoUpdate, db: Session = Depends(get_db)):
    solicitud = db.query(SolicitudInstalacion).filter(SolicitudInstalacion.id == solicitud_id).first()
    if not solicitud:
        raise HTTPException(status_code=404, detail="Solicitud no encontrada")
    
    if payload.estado not in ESTADOS_VALIDOS:
        raise HTTPException(
            status_code=400, 
            detail=f"Estado no válido. Usa: {', '.join(ESTADOS_VALIDOS)}"
        )
        
    solicitud.estado = payload.estado
    db.commit()
    db.refresh(solicitud)
    return solicitud

@router.delete("/{solicitud_id}", status_code=status.HTTP_200_OK)
def eliminar_solicitud(solicitud_id: int, db: Session = Depends(get_db)):
    solicitud = db.query(SolicitudInstalacion).filter(SolicitudInstalacion.id == solicitud_id).first()
    if not solicitud:
        raise HTTPException(status_code=404, detail="Solicitud no encontrada")
    
    db.delete(solicitud)
    db.commit()
    return {"message": "Solicitud eliminada correctamente"}
