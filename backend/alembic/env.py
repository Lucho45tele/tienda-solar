import asyncio
import os
import sys
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config

from alembic import context

# 1. Añadimos la ruta del proyecto para que pueda importar la carpeta 'app'
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# 2. IMPORTANTE: Importa aquí tu Base y TODOS tus modelos
# Ajusta 'app.db.base' a la ruta real donde tengas tu clase Base (declarative_base)
from app.db.base import Base 

# Si tus modelos no se importan aquí, Alembic no sabrá que existen y creará la BD vacía.
# Ejemplo:
# from app.models.producto import Producto
# from app.models.solicitud import SolicitudInstalacion
# from app.models.usuario import Usuario

# Objeto de configuración de Alembic
config = context.config

# Configuramos el logging si existe el archivo alembic.ini
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# 3. Sobrescribimos la URL de alembic.ini con la que pasamos por terminal
db_url = os.getenv("DATABASE_URL")
if db_url:
    config.set_main_option("sqlalchemy.url", db_url)

# Definimos la metadata para las migraciones
target_metadata = Base.metadata

def run_migrations_offline() -> None:
    """Ejecuta las migraciones en modo 'offline'."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()

def do_run_migrations(connection: Connection) -> None:
    """Lógica síncrona que se ejecuta dentro del contexto asíncrono."""
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()

async def run_async_migrations() -> None:
    """Crea el motor asíncrono y ejecuta las migraciones."""
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()

def run_migrations_online() -> None:
    """Punto de entrada para modo online, lanza el bucle asíncrono."""
    asyncio.run(run_async_migrations())

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()