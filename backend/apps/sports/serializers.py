from rest_framework import serializers
from .models import SportContent


class SportContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = SportContent
        fields = [
            "id", "title", "slug", "description", "sport_type",
            "cover_image", "banner_image", "video_url", "event_date",
            "is_live", "is_active", "created_at", "updated_at",
        ]
        read_only_fields = ["id", "slug", "created_at", "updated_at"]
