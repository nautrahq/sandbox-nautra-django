
# A demonstration that lives in one browser tab: nothing here is a secret.
DEBUG = False
ALLOWED_HOSTS = ["*"]
INSTALLED_APPS += ["library"]
MIDDLEWARE.insert(1, "whitenoise.middleware.WhiteNoiseMiddleware")
STATIC_ROOT = BASE_DIR / "static"
FORCE_SCRIPT_NAME = "/sandbox-nautra-django/app"
STATIC_URL = FORCE_SCRIPT_NAME + "/static/"
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
LANGUAGE_CODE = "ja"
TIME_ZONE = "Asia/Tokyo"
