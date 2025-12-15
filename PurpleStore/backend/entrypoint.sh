#!/bin/sh
set -e

# wait for DB
echo "Waiting for database..."
while ! nc -z ${DB_HOST:-db} ${DB_PORT:-5432}; do
  echo "Waiting for Postgres..."
  sleep 1
done
echo "Database is up"

# apply migrations (only backend container does this)
echo "Applying migrations..."
python manage.py migrate --noinput

# collect static
echo "Collecting static files..."
python manage.py collectstatic --noinput

# run gunicorn
echo "Starting gunicorn..."
exec gunicorn config.wsgi:application --bind 0.0.0.0:8000
