from django.db import models
from django.utils.text import slugify
from apps.categories.models import Category


class Movie(models.Model):
    CLASSIFICATION_CHOICES = [
        ("G", "G - Todo publico"),
        ("PG", "PG - Guia parental"),
        ("PG-13", "PG-13 - Mayores de 13"),
        ("R", "R - Restringido"),
        ("NC-17", "NC-17 - Solo adultos"),
    ]

    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=280, unique=True, blank=True)
    description = models.TextField(blank=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name="movies")
    cover_image = models.ImageField(upload_to="movies/covers/", blank=True, null=True)
    banner_image = models.ImageField(upload_to="movies/banners/", blank=True, null=True)
    video_url = models.URLField(blank=True)
    release_year = models.PositiveIntegerField(null=True, blank=True)
    duration = models.PositiveIntegerField(help_text="Duracion en minutos", null=True, blank=True)
    classification = models.CharField(max_length=10, choices=CLASSIFICATION_CHOICES, default="PG")
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Pelicula"
        verbose_name_plural = "Peliculas"
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
