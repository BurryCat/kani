from pathlib import Path
from .base import *

DEBUG = True

# Development-specific settings
DATABASES['default']['OPTIONS'] = {}

# Email backend for development
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'

# Logging
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['console'],
            'level': 'INFO',
        },
    },
}

# === Frontend Integration ===
# Path to the built frontend files (pcicare-web/dist)
FRONTEND_DIST = (
    Path(__file__).resolve().parent.parent.parent.parent / "pcicare-web" / "dist"
).resolve()

# Static files (JS, CSS, images from React build)
STATIC_URL = '/static/'
STATICFILES_DIRS = [
    FRONTEND_DIST,  # allows Django to serve dist/assets/*
]

# Templates: include dist so Django can serve index.html
TEMPLATES[0]['DIRS'] = TEMPLATES[0].get('DIRS', []) + [FRONTEND_DIST]
