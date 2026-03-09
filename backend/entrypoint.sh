#!/bin/bash
set -e

echo "Waiting for PostgreSQL..."
sleep 3

echo "Starting Flask app..."
exec gunicorn --bind 0.0.0.0:5000 --workers 2 --timeout 120 run:app
