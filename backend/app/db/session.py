import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

url = settings.DATABASE_URL
connect_args = {}
if "supabase" in url and "sslmode=" not in url:
    connect_args["sslmode"] = "require"

if ":6543" in url:
    connect_args["prepare_threshold"] = None

engine = create_engine(
    url,
    pool_pre_ping=True,
    pool_recycle=1800,
    pool_size=5,
    max_overflow=10,
    connect_args=connect_args,
    echo=False,
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()