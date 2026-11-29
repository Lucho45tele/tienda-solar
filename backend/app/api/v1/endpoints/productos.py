from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.producto import Producto
from app.services.cloudinary_service import CloudinaryService

router = APIRouter()
cloudinary_service = CloudinaryService()


@router.get("")
def listar_productos(db: Session = Depends(get_db)):
    return db.query(Producto).all()


@router.get("/{producto_id}")
def obtener_producto(producto_id: int, db: Session = Depends(get_db)):
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return producto


@router.post("/{producto_id}/imagen", status_code=status.HTTP_200_OK)
async def subir_imagen_producto(
    producto_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    # Validar que sea imagen
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="El archivo debe ser una imagen (jpg, png, webp...)",
        )

    # Subir a Cloudinary
    try:
        resultado = cloudinary_service.upload_image(file)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error al subir la imagen a Cloudinary: {str(e)}",
        )

    # Borrar la imagen anterior de Cloudinary si existía
    if producto.imagen_public_id:
        try:
            cloudinary_service.delete_image(producto.imagen_public_id)
        except Exception:
            # Si falla el borrado de la vieja, no bloqueamos la subida
            pass

    # Actualizar la BD con los nuevos datos
    producto.imagen_url = resultado["secure_url"]
    producto.imagen_public_id = resultado["public_id"]
    db.commit()
    db.refresh(producto)

    return producto


@router.delete("/{producto_id}/imagen", status_code=status.HTTP_200_OK)
def eliminar_imagen_producto(producto_id: int, db: Session = Depends(get_db)):
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    if not producto.imagen_public_id:
        raise HTTPException(status_code=400, detail="El producto no tiene imagen")

    # Borrar de Cloudinary
    try:
        cloudinary_service.delete_image(producto.imagen_public_id)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error al borrar la imagen de Cloudinary: {str(e)}",
        )

    # Limpiar la BD
    producto.imagen_url = None
    producto.imagen_public_id = None
    db.commit()
    db.refresh(producto)

    return producto
