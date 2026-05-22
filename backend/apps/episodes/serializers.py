from rest_framework import serializers
from .models import Episode


class EpisodeSerializer(serializers.ModelSerializer):
    season_number = serializers.IntegerField(source="season.season_number", read_only=True)
    series_title = serializers.CharField(source="season.series.title", read_only=True)

    class Meta:
        model = Episode
        fields = [
            "id", "season", "season_number", "series_title", "title", "episode_number",
            "description", "duration", "video_url", "thumbnail", "created_at", "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]
