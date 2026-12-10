
import os
from pathlib import Path
import dj_database_url
from django.core.management.utils import get_random_secret_key

BASE_DIR = Path(__file__).resolve().parent.parent


# ==========================================
# SECURITY SETTINGS
# ==========================================

IS_RENDER = os.environ.get("RENDER") == "true"

SECRET_KEY_FILE = BASE_DIR / ".django_secret_key"

SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY")

if not SECRET_KEY:
    if IS_RENDER:
        raise RuntimeError("DJANGO_SECRET_KEY must be configured")

    if SECRET_KEY_FILE.exists():
        SECRET_KEY = SECRET_KEY_FILE.read_text().strip()

    if not SECRET_KEY:
        SECRET_KEY = get_random_secret_key()
        SECRET_KEY_FILE.write_text(SECRET_KEY)


DEBUG = not IS_RENDER

ALLOWED_HOSTS = [
    "localhost",
    "127.0.0.1",
]

RENDER_EXTERNAL_HOSTNAME = os.environ.get(
    "RENDER_EXTERNAL_HOSTNAME"
)

if RENDER_EXTERNAL_HOSTNAME:
    ALLOWED_HOSTS.append(RENDER_EXTERNAL_HOSTNAME)


# ==========================================
# APPLICATIONS
# ==========================================

INSTALLED_APPS = [
    'jazzmin',

    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    'rest_framework',
    'corsheaders',

    'api',
]


# ==========================================
# MIDDLEWARE
# ==========================================

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',

    'corsheaders.middleware.CorsMiddleware',

    'whitenoise.middleware.WhiteNoiseMiddleware',

    'django.contrib.sessions.middleware.SessionMiddleware',

    'django.middleware.common.CommonMiddleware',

    'django.middleware.csrf.CsrfViewMiddleware',

    'django.contrib.auth.middleware.AuthenticationMiddleware',

    'django.contrib.messages.middleware.MessageMiddleware',

    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]


# ==========================================
# URL CONFIGURATION
# ==========================================

ROOT_URLCONF = 'vrn_backend.urls'


# ==========================================
# TEMPLATES
# ==========================================

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',

        'DIRS': [],

        'APP_DIRS': True,

        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',

                'django.contrib.auth.context_processors.auth',

                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'vrn_backend.wsgi.application'


# ==========================================
# DATABASE
# ==========================================

DATABASE_URL = os.environ.get("DATABASE_URL")

if DATABASE_URL:
    DATABASES = {
        'default': dj_database_url.parse(
            DATABASE_URL,
            conn_max_age=600,
            ssl_require=IS_RENDER,
        )
    }

elif IS_RENDER:
    raise RuntimeError("DATABASE_URL must be configured")

else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }


# ==========================================
# PASSWORD VALIDATION
# ==========================================

AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]


# ==========================================
# LANGUAGE AND TIME ZONE
# ==========================================

LANGUAGE_CODE = 'en-us'

TIME_ZONE = 'Asia/Kolkata'

USE_I18N = True

USE_TZ = True


# ==========================================
# STATIC FILES
# ==========================================

STATIC_URL = '/static/'

STATIC_ROOT = BASE_DIR / 'staticfiles'

STORAGES = {
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage",
    },

    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}


# ==========================================
# MEDIA FILES
# ==========================================

MEDIA_URL = '/media/'

MEDIA_ROOT = BASE_DIR / 'media'


# ==========================================
# DEFAULT PRIMARY KEY
# ==========================================

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'


# ==========================================
# REACT FRONTEND CONNECTION
# ==========================================

CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",

    "http://127.0.0.1:5173",

    "https://shrinidhi200403-hash.github.io",
]

CSRF_TRUSTED_ORIGINS = []

if RENDER_EXTERNAL_HOSTNAME:
    CSRF_TRUSTED_ORIGINS.append(
        f"https://{RENDER_EXTERNAL_HOSTNAME}"
    )


# ==========================================
# PRODUCTION SECURITY
# ==========================================

if IS_RENDER:

    SECURE_PROXY_SSL_HEADER = (
        "HTTP_X_FORWARDED_PROTO",
        "https",
    )

    SECURE_SSL_REDIRECT = True

    SESSION_COOKIE_SECURE = True

    CSRF_COOKIE_SECURE = True

    SECURE_CONTENT_TYPE_NOSNIFF = True


# ==========================================
# DJANGO REST FRAMEWORK
# ==========================================

REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}


# ==========================================
# VRN ENGINEERING - JAZZMIN ADMIN DASHBOARD
# ==========================================

JAZZMIN_SETTINGS = {

    "site_title": "VRN Engineering Admin",

    "site_header": "VRN Engineering",

    "site_brand": "VRN Engineering",

    "welcome_sign": "Welcome to VRN Engineering Admin Portal",

    "copyright": "VRN Engineering",

    "search_model": [
        "api.Customer",
        "api.Product",
        "api.Enquiry",
        "api.Review",
    ],

    "show_sidebar": True,

    "navigation_expanded": True,

    "order_with_respect_to": [
        "api",
        "api.customer",
        "api.product",
        "api.enquiry",
        "api.review",
        "auth",
    ],

    "topmenu_links": [
        {
            "name": "Dashboard",
            "url": "admin:index",
        },
        {
            "name": "View Website",
            "url": "https://shrinidhi200403-hash.github.io/vrn-engineering/",
            "new_window": True,
        },
    ],

    "icons": {
        "api": "fas fa-industry",
        "api.customer": "fas fa-users",
        "api.product": "fas fa-boxes",
        "api.enquiry": "fas fa-envelope",
        "api.review": "fas fa-star",
        "auth": "fas fa-user-shield",
        "auth.user": "fas fa-user",
        "auth.group": "fas fa-users-cog",
    },

    "default_icon_parents": "fas fa-folder",

    "default_icon_children": "fas fa-circle",

    "related_modal_active": False,

    "changeform_format": "horizontal_tabs",

    "show_ui_builder": False,
}


# ==========================================
# ADMIN DASHBOARD THEME
# ==========================================

JAZZMIN_UI_TWEAKS = {

    "theme": "flatly",

    "navbar": "navbar-dark",

    "sidebar": "sidebar-dark-primary",

    "accent": "accent-primary",

    "brand_colour": "navbar-primary",

    "navbar_fixed": True,

    "sidebar_fixed": True,

    "footer_fixed": False,

    "sidebar_nav_compact_style": True,

    "sidebar_nav_child_indent": True,

    "button_classes": {
        "primary": "btn-primary",
        "secondary": "btn-secondary",
        "info": "btn-info",
        "warning": "btn-warning",
        "danger": "btn-danger",
        "success": "btn-success",
    },
}
