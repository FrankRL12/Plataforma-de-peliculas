-- Script 04: Datos iniciales para Flixora
-- Ejecutar en flixora_db después de 02_create_tables.sql

\connect flixora_db

-- Categorías base
INSERT INTO categories_category (name, slug, description, is_active) VALUES
    ('Acción',         'accion',         'Películas y series de acción y aventura',          TRUE),
    ('Drama',          'drama',          'Historias dramáticas y emotivas',                  TRUE),
    ('Comedia',        'comedia',        'Contenido cómico y entretenimiento ligero',         TRUE),
    ('Terror',         'terror',         'Películas y series de terror y suspenso',           TRUE),
    ('Ciencia Ficción','ciencia-ficcion','Mundos futuristas, tecnología y espacio',           TRUE),
    ('Animación',      'animacion',      'Contenido animado para todas las edades',           TRUE),
    ('Documental',     'documental',     'Documentales y contenido informativo',              TRUE),
    ('Romance',        'romance',        'Historias de amor y relaciones',                   TRUE),
    ('Thriller',       'thriller',       'Suspenso, misterio y drama policiaco',              TRUE),
    ('Fantasía',       'fantasia',       'Mundos mágicos y criaturas fantásticas',           TRUE),
    ('Infantil',       'infantil',       'Contenido seguro y entretenido para niños',         TRUE),
    ('Familiar',       'familiar',       'Contenido apto para toda la familia',               TRUE),
    ('Deportes',       'deportes',       'Eventos y programas deportivos',                    TRUE),
    ('Historia',       'historia',       'Contenido histórico y biográfico',                  TRUE),
    ('Crimen',         'crimen',         'Dramas criminales y thrillers policiacos',          TRUE)
ON CONFLICT (slug) DO NOTHING;

-- Usuario administrador de ejemplo (contraseña: Admin1234! — cambiar en producción)
-- La contraseña debe hashearse con Django antes de insertar en producción
-- Esto es solo referencia; usar manage.py createsuperuser en la práctica

COMMENT ON TABLE categories_category IS 'Tabla de categorías de contenido de Flixora';
COMMENT ON TABLE movies_movie IS 'Tabla de películas de Flixora';
COMMENT ON TABLE series_series IS 'Tabla de series de Flixora';
COMMENT ON TABLE sports_sportcontent IS 'Tabla de contenido deportivo de Flixora';
