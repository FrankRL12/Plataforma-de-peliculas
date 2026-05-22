from rest_framework import viewsets, permissions, filters
from .models import Series
from .serializers import SeriesSerializer


class SeriesViewSet(viewsets.ModelViewSet):
    serializer_class = SeriesSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "description"]
    ordering_fields = ["release_year", "created_at", "title"]

    def get_queryset(self):
        qs = Series.objects.filter(is_active=True)
        category = self.request.query_params.get("category")
        featured = self.request.query_params.get("featured")
        if category:
            qs = qs.filter(category__slug=category)
        if featured:
            qs = qs.filter(is_featured=True)
        return qs

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.IsAuthenticated()]
        return [permissions.IsAdminUser()]
