from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SportContentViewSet

router = DefaultRouter()
router.register(r"", SportContentViewSet, basename="sport")

urlpatterns = [path("", include(router.urls))]
