from rest_framework import viewsets, permissions, filters
from .models import SportContent
from .serializers import SportContentSerializer


class SportContentViewSet(viewsets.ModelViewSet):
    serializer_class = SportContentSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "sport_type"]

    def get_queryset(self):
        qs = SportContent.objects.filter(is_active=True)
        sport_type = self.request.query_params.get("sport_type")
        is_live = self.request.query_params.get("is_live")
        if sport_type:
            qs = qs.filter(sport_type__icontains=sport_type)
        if is_live:
            qs = qs.filter(is_live=True)
        return qs

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.IsAuthenticated()]
        return [permissions.IsAdminUser()]
