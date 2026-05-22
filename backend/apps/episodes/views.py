from rest_framework import viewsets, permissions
from .models import Episode
from .serializers import EpisodeSerializer


class EpisodeViewSet(viewsets.ModelViewSet):
    serializer_class = EpisodeSerializer

    def get_queryset(self):
        qs = Episode.objects.all()
        season_id = self.request.query_params.get("season")
        if season_id:
            qs = qs.filter(season_id=season_id)
        return qs

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.IsAuthenticated()]
        return [permissions.IsAdminUser()]
