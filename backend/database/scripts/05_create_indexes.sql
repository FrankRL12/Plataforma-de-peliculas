-- Script 05: Crear índices de rendimiento para Flixora
-- Ejecutar en flixora_db después de 02_create_tables.sql

\connect flixora_db

-- Índices en users_user
CREATE INDEX IF NOT EXISTS idx_users_email ON users_user(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users_user(username);
CREATE INDEX IF NOT EXISTS idx_users_is_active ON users_user(is_active);

-- Índices en profiles_profile
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles_profile(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_is_child ON profiles_profile(is_child_profile);

-- Índices en categories_category
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories_category(slug);
CREATE INDEX IF NOT EXISTS idx_categories_is_active ON categories_category(is_active);

-- Índices en movies_movie
CREATE INDEX IF NOT EXISTS idx_movies_slug ON movies_movie(slug);
CREATE INDEX IF NOT EXISTS idx_movies_category_id ON movies_movie(category_id);
CREATE INDEX IF NOT EXISTS idx_movies_is_active ON movies_movie(is_active);
CREATE INDEX IF NOT EXISTS idx_movies_is_featured ON movies_movie(is_featured);
CREATE INDEX IF NOT EXISTS idx_movies_release_year ON movies_movie(release_year);
CREATE INDEX IF NOT EXISTS idx_movies_title_search ON movies_movie USING gin(to_tsvector('spanish', title));

-- Índices en series_series
CREATE INDEX IF NOT EXISTS idx_series_slug ON series_series(slug);
CREATE INDEX IF NOT EXISTS idx_series_category_id ON series_series(category_id);
CREATE INDEX IF NOT EXISTS idx_series_is_active ON series_series(is_active);
CREATE INDEX IF NOT EXISTS idx_series_is_featured ON series_series(is_featured);
CREATE INDEX IF NOT EXISTS idx_series_title_search ON series_series USING gin(to_tsvector('spanish', title));

-- Índices en seasons_season
CREATE INDEX IF NOT EXISTS idx_seasons_series_id ON seasons_season(series_id);
CREATE INDEX IF NOT EXISTS idx_seasons_number ON seasons_season(series_id, season_number);

-- Índices en episodes_episode
CREATE INDEX IF NOT EXISTS idx_episodes_season_id ON episodes_episode(season_id);
CREATE INDEX IF NOT EXISTS idx_episodes_number ON episodes_episode(season_id, episode_number);

-- Índices en sports_sportcontent
CREATE INDEX IF NOT EXISTS idx_sports_slug ON sports_sportcontent(slug);
CREATE INDEX IF NOT EXISTS idx_sports_is_active ON sports_sportcontent(is_active);
CREATE INDEX IF NOT EXISTS idx_sports_is_live ON sports_sportcontent(is_live);
CREATE INDEX IF NOT EXISTS idx_sports_event_date ON sports_sportcontent(event_date DESC);
CREATE INDEX IF NOT EXISTS idx_sports_sport_type ON sports_sportcontent(sport_type);
