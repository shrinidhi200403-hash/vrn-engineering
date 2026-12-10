import os
from pathlib import Path

import django

os.environ.setdefault(
    'DJANGO_SETTINGS_MODULE',
    'vrn_backend.settings'
)

django.setup()

from django.core.files import File
from api.models import Product


# FRONTEND IMAGE FOLDER

BASE_DIR = Path(__file__).resolve().parent

ASSETS_DIR = BASE_DIR.parent / 'src' / 'assets'


# IMAGE EXTENSIONS

EXTENSIONS = [
    '.jpeg.png',
    '.jpg.png',
    '.png',
    '.jpeg',
    '.jpg',
    '.webp',
    '.PNG',
    '.JPEG',
    '.JPG',
]


# FIND PRODUCT IMAGE

def find_image(folder, name):

    folders = [ASSETS_DIR / folder]

    if folder == 'components':
        folders.append(ASSETS_DIR)

    for directory in folders:

        for extension in EXTENSIONS:

            image_path = directory / f'{name}{extension}'

            if image_path.is_file():
                return image_path

    return None


# ======================================
# MACHINED COMPONENTS
# ======================================

components = [

    {
        'name': 'Flanged Components',
        'company': 'VRN Engineering',
        'type': 'CNC Machined Component',
        'image_name': 'product1',
    },

    {
        'name': 'Threaded Components',
        'company': 'VRN Engineering',
        'type': 'Precision Machined Component',
        'image_name': 'product2',
    },

    {
        'name': 'Precision Components',
        'company': 'VRN Engineering',
        'type': 'Precision Machined Component',
        'image_name': 'product3',
    },

    {
        'name': 'Custom Machined Components',
        'company': 'VRN Engineering',
        'type': 'Custom CNC & VMC Component',
        'image_name': 'product4',
    },

]


# ======================================
# MANUFACTURING MACHINERY
# ======================================

machinery = [

    {
        'name': 'Vertical Machining Center',
        'company': 'AMS',
        'type': 'VMC',
        'model': 'MCV450',
        'specification':
            '800 × 510 × 450 mm, U CAM 200 Dia 4th Axis',
        'quantity': 2,
        'image_name': 'vmc',
    },

    {
        'name': 'LMW CNC Machine',
        'company': 'LMW',
        'type': 'CNC Turning Center',
        'image_name': 'cnc-lmw',
    },

    {
        'name': 'ACE Jobber EVO',
        'company': 'ACE',
        'type': 'CNC Turning Center',
        'model': 'SJE08',
        'image_name': 'ace-jobber',
    },

    {
        'name': 'ACE Elite',
        'company': 'ACE',
        'type': 'CNC Turning Center',
        'model': 'SJ500 LM',
        'image_name': 'ace-elite',
    },

    {
        'name': 'ACE Super Jobber',
        'company': 'ACE',
        'type': 'CNC Turning Center',
        'model': 'Super Jobber',
        'image_name': 'ace-super-jobber',
    },

    {
        'name': 'ACE Jobber Junior',
        'company': 'ACE',
        'type': 'CNC Turning Center',
        'model': 'Jobber Junior',
        'image_name': 'ace-jobber-junior',
    },

]


# ======================================
# PRECISION INSTRUMENTS
# ======================================

instruments = [

    {
        'name': 'Digital Vernier Caliper',
        'type': 'Precision Measuring Instrument',
        'model': '1108-150',
        'specification': '0–150 mm',
        'image_name': 'digital-vernier',
    },

    {
        'name': 'Digital Height Gauge',
        'type': 'Height Measuring Instrument',
        'model': '20463',
        'specification': '0–300 mm',
        'image_name': 'height-gauge',
    },

    {
        'name': 'Outside Micrometer',
        'type': 'Precision Micrometer',
        'specification': 'Multiple ranges: 0–225 mm',
        'image_name': 'micrometer',
    },

    {
        'name': 'Digital Micrometer',
        'company': 'Mitutoyo',
        'type': 'Digital Measuring Instrument',
        'model': '293-240-30',
        'specification': '0–25 mm',
        'image_name': 'digital-micrometer',
    },

    {
        'name': 'Dial Vernier Caliper',
        'type': 'Dial Measuring Instrument',
        'specification': '0–200 mm / 0–300 mm',
        'image_name': 'dial-vernier',
    },

    {
        'name': 'Vernier Caliper',
        'type': 'Precision Measuring Instrument',
        'specification': '0–200 mm / 0–300 mm',
        'image_name': 'vernier-caliper',
    },

]


# ======================================
# IMPORT PRODUCTS INTO DATABASE
# ======================================

def import_products(products, category, folder):

    imported = 0
    existing = 0
    missing = 0

    for index, data in enumerate(products, start=1):

        # Avoid duplicate products

        if Product.objects.filter(
            name=data['name'],
            category=category
        ).exists():

            print(f"Already exists: {data['name']}")

            existing += 1

            continue

        image_path = find_image(
            folder,
            data['image_name']
        )

        if image_path is None:

            print(
                f"Image not found: {data['image_name']}"
            )

            missing += 1

            continue

        product = Product(

            category=category,

            name=data['name'],

            company=data.get('company', ''),

            description=data.get('description', ''),

            type=data.get('type', ''),

            model=data.get('model', ''),

            specification=data.get(
                'specification', ''
            ),

            quantity=data.get('quantity'),

            display_order=index,

            is_active=True,

        )

        with open(image_path, 'rb') as image_file:

            product.image.save(
                image_path.name,
                File(image_file),
                save=False
            )

        product.save()

        imported += 1

        print(f"Imported: {product.name}")

    return imported, existing, missing


# ======================================
# EXECUTE IMPORT
# ======================================

if __name__ == '__main__':

    print('\nStarting Product Import...\n')

    results = [

        import_products(
            components,
            'machined_components',
            'components'
        ),

        import_products(
            machinery,
            'machinery',
            'machinery'
        ),

        import_products(
            instruments,
            'precision_instruments',
            'instruments'
        ),

    ]

    print('\n================================')

    print('PRODUCT IMPORT SUMMARY')

    print('================================')

    print(
        'New products imported:',
        sum(result[0] for result in results)
    )

    print(
        'Existing products skipped:',
        sum(result[1] for result in results)
    )

    print(
        'Missing images:',
        sum(result[2] for result in results)
    )

    print(
        'Total products in database:',
        Product.objects.count()
    )

    print('================================')