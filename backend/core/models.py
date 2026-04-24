from django.db import models

class GovernmentScheme(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    eligibility = models.TextField()
    state = models.CharField(max_length=100, default='All India')
    link = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class MarketPrice(models.Model):
    crop_name = models.CharField(max_length=100)
    market_location = models.CharField(max_length=255)
    price_per_quintal = models.DecimalField(max_digits=10, decimal_places=2)
    change_today = models.DecimalField(max_digits=10, decimal_places=2, default=0.0)
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.crop_name} at {self.market_location} - ₹{self.price_per_quintal}"
