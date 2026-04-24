from rest_framework import serializers
from .models import User, FarmerProfile, BuyerProfile, ExpertProfile

class FarmerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = FarmerProfile
        fields = ['location', 'preferred_language', 'crop_type', 'soil_type']

class BuyerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = BuyerProfile
        fields = ['organization_name', 'contact_number', 'address']

class ExpertProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExpertProfile
        fields = ['expertise_area', 'qualification', 'years_of_experience']

class UserSerializer(serializers.ModelSerializer):
    farmer_profile = FarmerProfileSerializer(read_only=True)
    buyer_profile = BuyerProfileSerializer(read_only=True)
    expert_profile = ExpertProfileSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'role', 'farmer_profile', 'buyer_profile', 'expert_profile']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = ['username', 'password', 'email', 'first_name', 'last_name', 'role']
        
    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            role=validated_data.get('role', User.Role.FARMER)
        )
        if user.role == User.Role.FARMER:
            FarmerProfile.objects.create(user=user)
        elif user.role == User.Role.BUYER:
            BuyerProfile.objects.create(user=user)
        elif user.role == User.Role.EXPERT:
            ExpertProfile.objects.create(user=user)
        return user
