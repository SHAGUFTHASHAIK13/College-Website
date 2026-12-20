FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8000

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN DJANGO_DEBUG=False \
    DJANGO_SECRET_KEY=build-time-only-placeholder-key-not-used-at-runtime-0123456789 \
    python manage.py collectstatic --noinput

RUN addgroup --system app && adduser --system --ingroup app app && chown -R app:app /app
USER app

EXPOSE 8000

CMD ["sh", "-c", "python manage.py migrate --noinput && python manage.py seed_db && gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000} --workers 2"]
