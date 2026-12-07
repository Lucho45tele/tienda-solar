from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    DATABASE_URL: str
    CLOUDINARY_CLOUD_NAME: str
    CLOUDINARY_API_KEY: str
    CLOUDINARY_API_SECRET: str

    model_config = SettingsConfigDict(env_file=BASE_DIR / ".env")

print("🔍 VARIABLES EN EL SERVIDOR:", [k for k in os.environ.keys() if "DATABASE" in k or "CLOUDINARY" in k])

settings = Settings()
