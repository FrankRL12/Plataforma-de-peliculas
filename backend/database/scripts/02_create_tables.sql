-- Script 02: Crear tablas principales de Flixora en PostgreSQL
-- Ejecutar en la base de datos flixora_db

\connect flixora_db

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users_user (
    id              BIGSERIAL PRIMARY KEY,
    username        VARCHAR(150) NOT NULL UNIQUE,
    email           VARCHAR(254) NOT NULL UNIQUE,
    password        VARCHAR(128) NOT NULL,
    first_name      VARCHAR(100) NOT NULL DEFAULT '',
    last_name       VARCHAR(100) NOT NULL DEFAULT '',
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    is_staff        BOOLEAN NOT NULL DEFAULT FALSE,
    is_superuser    BOOLEAN NOT NULL DEFAULT FALSE,
    last_login      TIMESTAMPTZ,
    date_joined     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabla de perfiles
CREATE TABLE IF NOT EXISTS profiles_profile (
    id                  BIGSERIAL PRIMARY KEY,
    user_id             BIGINT NOT NULL REFERENCES users_user(id) ON DELETE CASCADE,
    name                VARCHAR(100) NOT NULL,
    avatar              VARCHAR(255),
    is_child_profile    BOOLEAN NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabla de categorías
CREATE TABLE IF NOT EXISTS categories_category (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL UNIQUE,
    slug        VARCHAR(120) NOT NULL UNIQUE,
    description TEXT NOT NULL DEFAULT '',
    is_active   BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabla de películas
CREATE TABLE IF NOT EXISTS movies_movie (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    slug            VARCHAR(280) NOT NULL UNIQUE,
    description     TEXT NOT NULL DEFAULT '',
    category_id     BIGINT REFERENCES categories_category(id) ON DELETE SET NULL,
    cover_image     VARCHAR(255),
    banner_image    VARCHAR(255),
    video_url       VARCHAR(2048) NOT NULL DEFAULT '',
    release_year    INTEGER CHECK (release_year >= 1888),
    duration        INTEGER CHECK (duration > 0),
    classification  VARCHAR(10) NOT NULL DEFAULT 'PG',
    is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabla de series
CREATE TABLE IF NOT EXISTS series_series (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    slug            VARCHAR(280) NOT NULL UNIQUE,
    description     TEXT NOT NULL DEFAULT '',
    category_id     BIGINT REFERENCES categories_category(id) ON DELETE SET NULL,
    cover_image     VARCHAR(255),
    banner_image    VARCHAR(255),
    release_year    INTEGER CHECK (release_year >= 1900),
    classification  VARCHAR(10) NOT NULL DEFAULT 'PG',
    is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabla de temporadas
CREATE TABLE IF NOT EXISTS seasons_season (
    id              BIGSERIAL PRIMARY KEY,
    series_id       BIGINT NOT NULL REFERENCES series_series(id) ON DELETE CASCADE,
    title           VARCHAR(255) NOT NULL DEFAULT '',
    season_number   INTEGER NOT NULL CHECK (season_number > 0),
    description     TEXT NOT NULL DEFAULT '',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (series_id, season_number)
);

-- Tabla de episodios
CREATE TABLE IF NOT EXISTS episodes_episode (
    id              BIGSERIAL PRIMARY KEY,
    season_id       BIGINT NOT NULL REFERENCES seasons_season(id) ON DELETE CASCADE,
    title           VARCHAR(255) NOT NULL,
    episode_number  INTEGER NOT NULL CHECK (episode_number > 0),
    description     TEXT NOT NULL DEFAULT '',
    duration        INTEGER CHECK (duration > 0),
    video_url       VARCHAR(2048) NOT NULL DEFAULT '',
    thumbnail       VARCHAR(255),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (season_id, episode_number)
);

-- Tabla de contenido deportivo
CREATE TABLE IF NOT EXISTS sports_sportcontent (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    slug            VARCHAR(280) NOT NULL UNIQUE,
    description     TEXT NOT NULL DEFAULT '',
    sport_type      VARCHAR(100) NOT NULL DEFAULT '',
    cover_image     VARCHAR(255),
    banner_image    VARCHAR(255),
    video_url       VARCHAR(2048) NOT NULL DEFAULT '',
    event_date      TIMESTAMPTZ,
    is_live         BOOLEAN NOT NULL DEFAULT FALSE,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
