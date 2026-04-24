from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from .models import GovernmentScheme, MarketPrice
from .serializers import GovernmentSchemeSerializer, MarketPriceSerializer

class GovernmentSchemeViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Read-only viewset for government schemes. Admins can manage them through Django admin.
    """
    queryset = GovernmentScheme.objects.all().order_by('-created_at')
    serializer_class = GovernmentSchemeSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_queryset(self):
        state = self.request.query_params.get('state', None)
        if state is not None:
            return self.queryset.filter(state__icontains=state)
        return self.queryset

class MarketPriceViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Read-only viewset for market APMC prices.
    """
    queryset = MarketPrice.objects.all().order_by('-date')
    serializer_class = MarketPriceSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_queryset(self):
        crop = self.request.query_params.get('crop', None)
        if crop is not None:
            return self.queryset.filter(crop_name__icontains=crop)
        return self.queryset

from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

@api_view(['POST'])
@permission_classes([AllowAny])
def recommend_crop(request):
    """
    Mock endpoint for ML crop recommendation.
    Expected payload: { "soil_ph": 6.5, "temperature": 25, "rainfall": 100 }
    """
    return Response({
        "recommended_crop": "Wheat",
        "confidence_score": 0.92,
        "advice": "Ideal conditions for Wheat cultivation based on your soil profile."
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def detect_disease(request):
    """
    Mock endpoint for ML plant disease detection.
    Expected: Image file upload in 'image' key.
    """
    return Response({
        "disease": "Early Blight",
        "confidence_score": 0.88,
        "treatment_suggestion": "Apply fungicide immediately and maintain dry foliage."
    })
