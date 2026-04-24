from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import GovernmentSchemeViewSet, MarketPriceViewSet, recommend_crop, detect_disease

router = DefaultRouter()
router.register(r'schemes', GovernmentSchemeViewSet, basename='schemes')
router.register(r'market-prices', MarketPriceViewSet, basename='market-prices')

urlpatterns = [
    path('', include(router.urls)),
    path('ml/recommend/', recommend_crop, name='ml_recommend_crop'),
    path('ml/disease/', detect_disease, name='ml_detect_disease'),
]

