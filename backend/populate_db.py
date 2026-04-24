from core.models import GovernmentScheme, MarketPrice

# Clear existing to avoid duplicates if run multiple times
GovernmentScheme.objects.all().delete()
MarketPrice.objects.all().delete()

# Create Schemes
schemes_data = [
    {
        "title": 'PM-Kisan Samman Nidhi', 
        "state": 'All India', 
        "description": 'Financial benefit of Rs 6000/- per year in three equal installments to all landholding farmer families.',
        "eligibility": "All landholding farmers' families",
        "link": "https://pmkisan.gov.in/"
    },
    {
        "title": 'Pradhan Mantri Fasal Bima Yojana', 
        "state": 'All India', 
        "description": 'Crop insurance for unpredictable natural events affecting yields.',
        "eligibility": "All farmers growing notified crops in a notified area",
        "link": "https://pmfby.gov.in/"
    },
    {
        "title": 'Soil Health Card Scheme', 
        "state": 'All India', 
        "description": 'Provides soil recommendations for optimized fertilizer usage.',
        "eligibility": "All farmers",
        "link": "https://soilhealth.dac.gov.in/"
    },
]

for sd in schemes_data:
    GovernmentScheme.objects.create(**sd)

print(f"Created {len(schemes_data)} schemes.")

# Create Market Prices
market_data = [
    {
        "crop_name": "Wheat",
        "market_location": "Mansa APMC, Punjab",
        "price_per_quintal": 2275.00,
        "change_today": 15.00
    },
    {
        "crop_name": "Rice (Paddy)",
        "market_location": "Karnal APMC, Haryana",
        "price_per_quintal": 2183.00,
        "change_today": -5.00
    },
    {
        "crop_name": "Cotton",
        "market_location": "Rajkot APMC, Gujarat",
        "price_per_quintal": 7100.00,
        "change_today": 50.00
    },
    {
        "crop_name": "Soyabean",
        "market_location": "Indore APMC, MP",
        "price_per_quintal": 4600.00,
        "change_today": 20.00
    }
]

for md in market_data:
    MarketPrice.objects.create(**md)

print(f"Created {len(market_data)} market prices.")
