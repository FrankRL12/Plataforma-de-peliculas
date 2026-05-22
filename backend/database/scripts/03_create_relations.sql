-- Script 03: Crear relaciones, constraints y triggers de Flixora
-- Ejecutar en flixora_db después de 02_create_tables.sql

\connect flixora_db

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Aplicar trigger a todas las tablas con updated_at
DO $$
DECLARE
    t TEXT;
BEGIN
    FOREACH t IN ARRAY ARRAY[
        'profiles_profile',
        'categories_category',
        'movies_movie',
        'series_series',
        'seasons_season',
        'episodes_episode',
        'sports_sportcontent'
    ]
    LOOP
        EXECUTE format(
            'CREATE TRIGGER trigger_update_%s
             BEFORE UPDATE ON %s
             FOR EACH ROW EXECUTE FUNCTION update_updated_at_column()',
            replace(t, '.', '_'), t
        );
    END LOOP;
END $$;

-- Constraint: clasificación válida para películas
ALTER TABLE movies_movie
    ADD CONSTRAINT movies_classification_valid
    CHECK (classification IN ('G', 'PG', 'PG-13', 'R', 'NC-17'));

-- Constraint: clasificación válida para series
ALTER TABLE series_series
    ADD CONSTRAINT series_classification_valid
    CHECK (classification IN ('G', 'PG', 'PG-13', 'R', 'NC-17'));

-- Constraint: un usuario no puede tener más de 5 perfiles
CREATE OR REPLACE FUNCTION check_profile_limit()
RETURNS TRIGGER AS $$
BEGIN
    IF (SELECT COUNT(*) FROM profiles_profile WHERE user_id = NEW.user_id) >= 5 THEN
        RAISE EXCEPTION 'Un usuario no puede tener mas de 5 perfiles';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_profile_limit
    BEFORE INSERT ON profiles_profile
    FOR EACH ROW EXECUTE FUNCTION check_profile_limit();
