# Django's admin on the stock Python image: nothing here is built for WebAssembly.
FROM docker.io/library/python:3.13-alpine
RUN pip install --no-cache-dir "django>=5.2,<6" whitenoise gunicorn
WORKDIR /app
RUN django-admin startproject config . && python manage.py startapp library
COPY image/words.py image/apps.py image/models.py image/admin.py library/
COPY image/settings.py image/seed.py ./
RUN cat settings.py >> config/settings.py && rm settings.py \
  && python manage.py makemigrations library && python manage.py migrate && python manage.py collectstatic --noinput \
  && python manage.py shell < seed.py && rm seed.py && python -m compileall -q .
# gunicorn takes the path of the application in the page around it from SCRIPT_NAME.
ENV SCRIPT_NAME=/sandbox-nautra-django/app
EXPOSE 8000
CMD ["gunicorn", "config.wsgi", "-b", "0.0.0.0:8000", "-w", "1", "--worker-tmp-dir", "/tmp"]
