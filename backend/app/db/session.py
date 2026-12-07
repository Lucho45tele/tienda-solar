from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from app.core.config import settings

# 1. Creamos el motor asíncrono.
# El connect_args es CRUCIAL para el Transaction Pooler (puerto 6543) de Supabase.
engine = create_async_engine(
    settings.DATABASE_URL,
    connect_args={"statement_cache_size": 0},
    echo=False, # Cámbialo a True si quieres ver las consultas SQL en consola
)

# 2. Creamos la fábrica de sesiones asíncronas
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    autocommit=False,
    autoflush=False,
    expire_on_commit=False,
)

# 3. La función get_db que estábamos buscando
async def get_db():
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()