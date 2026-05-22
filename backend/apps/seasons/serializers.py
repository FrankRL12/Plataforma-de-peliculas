from rest_framework import serializers
from .models import Season


class SeasonSerializer(serializers.ModelSerializer):
    series_title = serializers.CharField(source="series.title", read_only=True)

    class Meta:
        model = Season
        fields = ["id", "series", "series_title", "title", "season_number", "description", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]
