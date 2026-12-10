import os
import django
from pathlib import Path

os.environ.setdefault(
    "DJANGO_SETTINGS_MODULE",
    "vrn_backend.settings"
)

django.setup()

from django.core.files import File
from api.models import Customer

BASE_DIR = Path(__file__).resolve().parent.parent
IMAGE_DIR = BASE_DIR / "src" / "assets" / "customers"

customers = [
    {
        "name": "ROOTS INDUSTRIES INDIA LIMITED",
        "logo": "roots.png",
        "description": "Manufacturer of automotive horns and related products, serving the automotive industry.",
    },
    {
        "name": "TRIDENT ENGINEERS",
        "logo": "trident.png",
        "description": "Manufacturer and exporter of commercial kitchen equipment and food processing machinery.",
    },
    {
        "name": "VISION TECH ENGINEERS",
        "logo": "vision.png",
        "description": "Specializes in engineering design, product development and sheet metal fabrication solutions.",
    },
    {
        "name": "LAKSHMI PRECISION TECHNOLOGIES LTD (LPT)",
        "logo": "lpt.png",
        "description": "Specializes in precision-machined components, die casting and assemblies for textile and engineering industries.",
    },
]

for data in customers:

    image_path = IMAGE_DIR / data["logo"]

    if not image_path.exists():
        print(f"Image not found: {image_path}")
        continue

    customer, created = Customer.objects.get_or_create(
        name=data["name"],
        defaults={
            "description": data["description"],
            "location": "Coimbatore",
            "is_active": True,
        }
    )

    if created or not customer.logo:
        with open(image_path, "rb") as image_file:
            customer.logo.save(
                data["logo"],
                File(image_file),
                save=True
            )

    print(f"Imported: {customer.name}")

print("Customer import process completed!")