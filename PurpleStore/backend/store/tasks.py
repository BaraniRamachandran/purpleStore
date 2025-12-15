from celery import shared_task
from datetime import datetime, timedelta
from django.utils import timezone

@shared_task
def test_task():
    print("Celery is working!")
    return "Task completed"

@shared_task
def clean_expired_carts():
    print("Running: clean_expired_carts")
    # TODO: Delete abandoned carts older than 24 hrs
    return "Expired carts cleaned."


@shared_task
def send_daily_deals_email():
    print("Running: send_daily_deals_email")
    # TODO: send email logic
    return "Daily deal emails sent."


@shared_task
def update_stock_levels():
    print("Running: update_stock_levels")
    # TODO: sync products stock
    return "Stock updated."