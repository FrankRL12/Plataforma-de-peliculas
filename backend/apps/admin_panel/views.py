from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from apps.users.models import User
from apps.users.serializers import UserSerializer
from apps.profiles.models import Profile
from apps.profiles.serializers import ProfileSerializer
from apps.categories.models import Category
from apps.categories.serializers import CategorySerializer
from apps.movies.models import Movie
from apps.movies.serializers import MovieSerializer
from apps.series.models import Series
from apps.series.serializers import SeriesSerializer
from apps.seasons.models import Season
from apps.seasons.serializers import SeasonSerializer
from apps.episodes.models import Episode
from apps.episodes.serializers import EpisodeSerializer
from apps.sports.models import SportContent
from apps.sports.serializers import SportContentSerializer


def _list_create(request, Model, Serializer, queryset=None):
    if queryset is None:
        queryset = Model.objects.all()
    if request.method == "GET":
        search = request.query_params.get("search", "")
        if search and hasattr(Model, "_meta"):
            field_names = [f.name for f in Model._meta.get_fields()]
            if "title" in field_names:
                queryset = queryset.filter(title__icontains=search)
            elif "name" in field_names:
                queryset = queryset.filter(name__icontains=search)
        serializer = Serializer(queryset, many=True)
        return Response(serializer.data)
    serializer = Serializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


def _detail(request, pk, Model, Serializer):
    try:
        obj = Model.objects.get(pk=pk)
    except Model.DoesNotExist:
        return Response({"error": "No encontrado"}, status=status.HTTP_404_NOT_FOUND)
    if request.method == "GET":
        return Response(Serializer(obj).data)
    if request.method in ["PUT", "PATCH"]:
        serializer = Serializer(obj, data=request.data, partial=(request.method == "PATCH"))
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    obj.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(["GET"])
@permission_classes([IsAdminUser])
def dashboard_stats(request):
    return Response({
        "users": User.objects.count(),
        "movies": Movie.objects.count(),
        "series": Series.objects.count(),
        "sports": SportContent.objects.count(),
        "categories": Category.objects.count(),
        "episodes": Episode.objects.count(),
        "seasons": Season.objects.count(),
        "profiles": Profile.objects.count(),
    })


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_users(request):
    return _list_create(request, User, UserSerializer)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_user_detail(request, pk):
    return _detail(request, pk, User, UserSerializer)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_movies(request):
    return _list_create(request, Movie, MovieSerializer, Movie.objects.all())


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_movie_detail(request, pk):
    return _detail(request, pk, Movie, MovieSerializer)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_series(request):
    return _list_create(request, Series, SeriesSerializer, Series.objects.all())


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_series_detail(request, pk):
    return _detail(request, pk, Series, SeriesSerializer)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_seasons(request):
    return _list_create(request, Season, SeasonSerializer)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_season_detail(request, pk):
    return _detail(request, pk, Season, SeasonSerializer)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_episodes(request):
    return _list_create(request, Episode, EpisodeSerializer)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_episode_detail(request, pk):
    return _detail(request, pk, Episode, EpisodeSerializer)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_categories(request):
    return _list_create(request, Category, CategorySerializer)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_category_detail(request, pk):
    return _detail(request, pk, Category, CategorySerializer)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_sports(request):
    return _list_create(request, SportContent, SportContentSerializer, SportContent.objects.all())


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_sport_detail(request, pk):
    return _detail(request, pk, SportContent, SportContentSerializer)


@api_view(["GET", "POST"])
@permission_classes([IsAdminUser])
def admin_profiles(request):
    return _list_create(request, Profile, ProfileSerializer)


@api_view(["GET", "PUT", "PATCH", "DELETE"])
@permission_classes([IsAdminUser])
def admin_profile_detail(request, pk):
    return _detail(request, pk, Profile, ProfileSerializer)
