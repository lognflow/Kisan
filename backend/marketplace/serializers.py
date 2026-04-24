from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    seller_name = serializers.CharField(source='seller.get_full_name', read_only=True)
    seller_username = serializers.CharField(source='seller.username', read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'seller', 'seller_name', 'seller_username', 'name', 'description', 'price', 'quantity_available', 'unit', 'image', 'created_at']
        read_only_fields = ['seller', 'created_at']
