from rest_framework import generics, permissions
from rest_framework.response import Response
from .models import User, FarmerProfile, BuyerProfile, ExpertProfile
from .serializers import RegisterSerializer, UserSerializer, FarmerProfileSerializer, BuyerProfileSerializer, ExpertProfileSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = (permissions.AllowAny,)

class UserProfileView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        return self.request.user

class ProfileUpdateView(generics.RetrieveUpdateAPIView):
    permission_classes = (permissions.IsAuthenticated,)

    def get_serializer_class(self):
        user = self.request.user
        if user.role == User.Role.FARMER:
            return FarmerProfileSerializer
        elif user.role == User.Role.BUYER:
            return BuyerProfileSerializer
        elif user.role == User.Role.EXPERT:
            return ExpertProfileSerializer
        return FarmerProfileSerializer # Fallback

    def get_object(self):
        user = self.request.user
        if user.role == User.Role.FARMER:
            profile, _ = FarmerProfile.objects.get_or_create(user=user)
        elif user.role == User.Role.BUYER:
            profile, _ = BuyerProfile.objects.get_or_create(user=user)
        elif user.role == User.Role.EXPERT:
            profile, _ = ExpertProfile.objects.get_or_create(user=user)
        else:
            profile, _ = FarmerProfile.objects.get_or_create(user=user)
        return profile
