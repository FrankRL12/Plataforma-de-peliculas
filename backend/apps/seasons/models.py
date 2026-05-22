from django.db import models
from apps.series.models import Series


class Season(models.Model):
    series = models.ForeignKey(Series, on_delete=models.CASCADE, related_name="seasons")
    title = models.CharField(max_length=255, blank=True)
    season_number = models.PositiveIntegerField()
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Temporada"
        verbose_name_plural = "Temporadas"
        ordering = ["season_number"]
        unique_together = ["series", "season_number"]

    def __str__(self):
        return f"{self.series.title} - Temporada {self.season_number}"
