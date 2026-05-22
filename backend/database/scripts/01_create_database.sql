-- Script 01: Crear base de datos y usuario para Flixora en PostgreSQL
-- Ejecutar como superusuario de PostgreSQL (e.g., postgres)

CREATE DATABASE flixora_db
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'es_MX.UTF-8'
    LC_CTYPE = 'es_MX.UTF-8'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1;

CREATE USER flixora_user WITH
    LOGIN
    NOSUPERUSER
    NOCREATEDB
    NOCREATEROLE
    NOINHERIT
    NOREPLICATION
    PASSWORD 'flixora_secure_password_change_me';

GRANT ALL PRIVILEGES ON DATABASE flixora_db TO flixora_user;

\connect flixora_db

GRANT ALL ON SCHEMA public TO flixora_user;

COMMENT ON DATABASE flixora_db IS 'Base de datos principal de la plataforma Flixora';
