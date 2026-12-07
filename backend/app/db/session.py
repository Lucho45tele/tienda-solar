from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy.pool import NullPool
from app.core.config import settings

# Opción A: Usar NullPool (Recomendado)
engine = create_async_engine(
    settings.DATABASE_URL,
    poolclass=NullPool, 
)

# Opción B: Desactivar las sentencias preparadas
# engine = create_async_engine(
#     settings.DATABASE_URL,
#     connect_args={"statement_cache_size": 0},
# )