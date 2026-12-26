
# A demonstration that lives in one browser tab: nothing here is a secret.
DEBUG = False
ALLOWED_HOSTS = ["*"]
INSTALLED_APPS += ["library"]
MIDDLEWARE.insert(1, "whitenoise.middleware.WhiteNoiseMiddleware")
MIDDLEWARE.insert(MIDDLEWARE.index("django.middleware.common.CommonMiddleware"), "django.middleware.locale.LocaleMiddleware")
STATIC_ROOT = BASE_DIR / "static"
FORCE_SCRIPT_NAME = "/sandbox-nautra-django/app"
STATIC_URL = FORCE_SCRIPT_NAME + "/static/"
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
LANGUAGE_CODE = "en"
LANGUAGES = [("en", "English"), ("ja", "日本語"), ("zh-hans", "简体中文")]
TIME_ZONE = "Asia/Tokyo"
