from django.db import models
from django.utils.text import slugify


class SportContent(models.Model):
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=280, unique=True, blank=True)
    description = models.TextField(blank=True)
    sport_type = models.CharField(max_length=100, blank=True)
    cover_image = models.ImageField(upload_to="sports/covers/", blank=True, null=True)
    banner_image = models.ImageField(upload_to="sports/banners/", blank=True, null=True)
    video_url = models.URLField(blank=True)
    event_date = models.DateTimeField(null=True, blank=True)
    is_live = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Contenido Deportivo"
        verbose_name_plural = "Contenido Deportivo"
        ordering = ["-event_date", "-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
