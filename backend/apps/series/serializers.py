from rest_framework import serializers
from .models import Series


class SeriesSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)

    class Meta:
        model = Series
        fields = [
            "id", "title", "slug", "description", "category", "category_name",
            "cover_image", "banner_image", "release_year", "classification",
            "is_featured", "is_active", "created_at", "updated_at",
        ]
        read_only_fields = ["id", "slug", "created_at", "updated_at"]
