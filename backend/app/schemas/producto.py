from decimal import Decimal
from pydantic import BaseModel

class ProductoBase(BaseModel):
    nombre: str
    modelo: str | None = None
    descripcion: str | None = None
    precio: Decimal

class ProductoCreate(ProductoBase):
    pass

class ProductoUpdate(ProductoBase):
    pass
