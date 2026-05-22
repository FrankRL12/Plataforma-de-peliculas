from django.urls import path
from . import views

urlpatterns = [
    path("stats/", views.dashboard_stats, name="admin-stats"),
    path("users/", views.admin_users, name="admin-users"),
    path("users/<int:pk>/", views.admin_user_detail, name="admin-user-detail"),
    path("movies/", views.admin_movies, name="admin-movies"),
    path("movies/<int:pk>/", views.admin_movie_detail, name="admin-movie-detail"),
    path("series/", views.admin_series, name="admin-series"),
    path("series/<int:pk>/", views.admin_series_detail, name="admin-series-detail"),
    path("seasons/", views.admin_seasons, name="admin-seasons"),
    path("seasons/<int:pk>/", views.admin_season_detail, name="admin-season-detail"),
    path("episodes/", views.admin_episodes, name="admin-episodes"),
    path("episodes/<int:pk>/", views.admin_episode_detail, name="admin-episode-detail"),
    path("categories/", views.admin_categories, name="admin-categories"),
    path("categories/<int:pk>/", views.admin_category_detail, name="admin-category-detail"),
    path("sports/", views.admin_sports, name="admin-sports"),
    path("sports/<int:pk>/", views.admin_sport_detail, name="admin-sport-detail"),
    path("profiles/", views.admin_profiles, name="admin-profiles"),
    path("profiles/<int:pk>/", views.admin_profile_detail, name="admin-profile-detail"),
]
