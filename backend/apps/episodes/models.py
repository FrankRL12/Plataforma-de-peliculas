from django.db import models
from apps.seasons.models import Season


class Episode(models.Model):
    season = models.ForeignKey(Season, on_delete=models.CASCADE, related_name="episodes")
    title = models.CharField(max_length=255)
    episode_number = models.PositiveIntegerField()
    description = models.TextField(blank=True)
    duration = models.PositiveIntegerField(help_text="Duracion en minutos", null=True, blank=True)
    video_url = models.URLField(blank=True)
    thumbnail = models.ImageField(upload_to="episodes/thumbnails/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Episodio"
        verbose_name_plural = "Episodios"
        ordering = ["episode_number"]
        unique_together = ["season", "episode_number"]

    def __str__(self):
        return f"{self.season} - Ep {self.episode_number}: {self.title}"
