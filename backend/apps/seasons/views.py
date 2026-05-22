from rest_framework import viewsets, permissions
from .models import Season
from .serializers import SeasonSerializer


class SeasonViewSet(viewsets.ModelViewSet):
    serializer_class = SeasonSerializer

    def get_queryset(self):
        qs = Season.objects.all()
        series_id = self.request.query_params.get("series")
        if series_id:
            qs = qs.filter(series_id=series_id)
        return qs

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.IsAuthenticated()]
        return [permissions.IsAdminUser()]
