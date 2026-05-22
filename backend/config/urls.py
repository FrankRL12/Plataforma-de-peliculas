from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('api/auth/', include('apps.users.urls')),
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/profiles/', include('apps.profiles.urls')),
    path('api/categories/', include('apps.categories.urls')),
    path('api/movies/', include('apps.movies.urls')),
    path('api/series/', include('apps.series.urls')),
    path('api/seasons/', include('apps.seasons.urls')),
    path('api/episodes/', include('apps.episodes.urls')),
    path('api/sports/', include('apps.sports.urls')),
    path('api/admin-panel/', include('apps.admin_panel.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
