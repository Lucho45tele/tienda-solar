import cloudinary
import cloudinary.uploader
from app.core.config import settings

cloudinary.config(
    cloud_name=settings.CLOUDINARY_CLOUD_NAME,
    api_key=settings.CLOUDINARY_API_KEY,
    api_secret=settings.CLOUDINARY_API_SECRET,
    secure=True,
)


class CloudinaryService:
    def upload_image(self, file, folder: str = "productos"):
        """Sube una imagen a Cloudinary y devuelve el resultado."""
        result = cloudinary.uploader.upload(
            file.file,
            folder=folder,
        )
        return result

    def delete_image(self, public_id: str) -> bool:
        """Borra una imagen de Cloudinary por su public_id."""
        result = cloudinary.uploader.destroy(public_id)
        return result.get("result") == "ok"
