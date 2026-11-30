from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.producto import Producto
from app.schemas.producto import ProductoCreate, ProductoUpdate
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

@router.post("", status_code=status.HTTP_201_CREATED)
def crear_producto(payload: ProductoCreate, db: Session = Depends(get_db)):
    nuevo_producto = Producto(**payload.model_dump())
    db.add(nuevo_producto)
    db.commit()
    db.refresh(nuevo_producto)
    return nuevo_producto

@router.put("/{producto_id}")
def actualizar_producto(producto_id: int, payload: ProductoUpdate, db: Session = Depends(get_db)):
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    for key, value in payload.model_dump().items():
        setattr(producto, key, value)
    db.commit()
    db.refresh(producto)
    return producto

@router.delete("/{producto_id}", status_code=status.HTTP_200_OK)
def eliminar_producto(producto_id: int, db: Session = Depends(get_db)):
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    if producto.imagen_public_id:
        try:
            cloudinary_service.delete_image(producto.imagen_public_id)
        except Exception:
            pass
    db.delete(producto)
    db.commit()
    return {"message": "Producto eliminado"}

@router.post("/{producto_id}/imagen", status_code=status.HTTP_200_OK)
async def subir_imagen_producto(
    producto_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    producto = db.query(Producto).filter(Producto.id == producto_id).first()
    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Debe ser una imagen")
    try:
        resultado = cloudinary_service.upload_image(file)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error Cloudinary: {str(e)}")
    if producto.imagen_public_id:
        try:
            cloudinary_service.delete_image(producto.imagen_public_id)
        except Exception:
            pass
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
    try:
        cloudinary_service.delete_image(producto.imagen_public_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error Cloudinary: {str(e)}")
    producto.imagen_url = None
    producto.imagen_public_id = None
    db.commit()
    db.refresh(producto)
    return producto
