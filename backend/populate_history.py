import os
import django
from datetime import timedelta
from django.utils import timezone
import random

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import MarketPrice

MarketPrice.objects.all().delete()

crops = ['Tomato', 'Potato', 'Onion']
locations = ['Mansa APMC, Punjab', 'Karnal APMC, Haryana', 'Rajkot APMC, Gujarat']
base_prices = {'Tomato': 2000, 'Potato': 1500, 'Onion': 2500}

now = timezone.now()

for crop, location in zip(crops, locations):
    base_price = base_prices[crop]
    for i in range(30):
        date = now - timedelta(days=30-i)
        # Random fluctuation between -5% and +5%
        fluctuation = random.uniform(-0.05, 0.05)
        price = base_price * (1 + fluctuation)
        
        change = price - base_price
        base_price = price # update base price for next iteration to create a trend
        
        MarketPrice.objects.create(
            crop_name=crop,
            market_location=location,
            price_per_quintal=round(price, 2),
            change_today=round(change, 2),
            date=date
        )

print("Historical data created successfully.")
