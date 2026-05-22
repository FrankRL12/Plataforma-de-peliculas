from rest_framework import serializers
from .models import Profile


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ["id", "user", "name", "avatar", "is_child_profile", "created_at", "updated_at"]
        read_only_fields = ["id", "user", "created_at", "updated_at"]
