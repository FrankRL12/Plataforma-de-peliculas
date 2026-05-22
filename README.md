# Flixora

Plataforma de streaming de video estilo HBO Max construida con **Django REST Framework** en el backend y **React + Vite** en el frontend.

---

## Tecnologias

| Capa | Tecnologia | Version |
|------|-----------|---------|
| Backend | Python | >= 3.10 |
| Backend | Django | 6.0.5 |
| Backend | Django REST Framework | 3.17.1 |
| Backend | djangorestframework-simplejwt | 5.5.1 |
| Backend | django-cors-headers | 4.9.0 |
| Backend | Pillow | 12.2.0 |
| Backend | Base de datos | SQLite 3 |
| Frontend | Node.js | >= 18 |
| Frontend | React | 19.2.6 |
| Frontend | Vite | 8 |
| Frontend | React Router | 7 |
| Frontend | Axios | 1.x |

---

## Prerrequisitos

Antes de comenzar, asegurate de tener instalado:

- **Python** >= 3.10 — [python.org](https://python.org)
- **Node.js** >= 18 + **npm** >= 9 — [nodejs.org](https://nodejs.org)
- **Git** (opcional, para clonar el repositorio)

Para verificar que los tienes instalados:

```bash
python --version
node --version
npm --version
```

---

## Estructura del proyecto

```
flixora/
├── backend/                    # API Django REST
│   ├── manage.py
│   ├── requirements.txt
│   ├── venv/                   # Entorno virtual Python (no incluido en git)
│   ├── config/                 # Configuracion Django
│   │   ├── settings.py
│   │   └── urls.py
│   ├── apps/                   # Modulos de la aplicacion
│   │   ├── users/              # Autenticacion y usuarios
│   │   ├── profiles/           # Perfiles de usuario
│   │   ├── categories/         # Categorias de contenido
│   │   ├── movies/             # Peliculas
│   │   ├── series/             # Series
│   │   ├── seasons/            # Temporadas
│   │   ├── episodes/           # Episodios
│   │   ├── sports/             # Contenido deportivo
│   │   └── admin_panel/        # Panel administrativo propio
│   └── database/
│       ├── db.sqlite3          # Base de datos (generada al migrar)
│       └── scripts/            # Scripts SQL para migracion a PostgreSQL
│
└── frontend/                   # App React + Vite
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── pages/              # Login, Home, Movies, Series, etc.
        ├── components/         # Navbar, Footer, cards, carruseles, etc.
        ├── context/            # AuthContext (sesion global)
        ├── hooks/              # useAuth
        └── api/                # Cliente Axios con interceptores JWT
```

---

## Instalacion y configuracion

### 1. Clonar el repositorio

```bash
git clone <url-del-repo>
cd flixora
```

O si ya tienes los archivos, simplemente navega a la carpeta `flixora/`.

---

### 2. Configurar el Backend

#### 2.1 Navegar a la carpeta del backend

```bash
cd backend
```

#### 2.2 Crear el entorno virtual

**Windows:**
```bash
python -m venv venv
```

**Linux / macOS:**
```bash
python3 -m venv venv
```

#### 2.3 Activar el entorno virtual

**Windows (PowerShell):**
```powershell
venv\Scripts\Activate.ps1
```

**Windows (CMD):**
```cmd
venv\Scripts\activate.bat
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

Al activarse veras `(venv)` al inicio de tu terminal.

#### 2.4 Instalar dependencias Python

```bash
pip install -r requirements.txt
```

#### 2.5 Aplicar las migraciones

```bash
python manage.py migrate
```

Esto crea el archivo `database/db.sqlite3` con todas las tablas.

#### 2.6 Crear un superusuario (administrador)

```bash
python manage.py createsuperuser
```

Ingresa el **email**, **username** y **contrasena** que quieras usar para el panel de administracion.

#### 2.7 Iniciar el servidor de desarrollo

```bash
python manage.py runserver
```

El backend queda disponible en: `http://localhost:8000`

---

### 3. Configurar el Frontend

Abre una **nueva terminal** (mantén el backend corriendo) y navega a la carpeta del frontend:

#### 3.1 Navegar a la carpeta del frontend

```bash
cd frontend
```

*(Desde la raiz de `flixora/`, o `cd ../frontend` si estabas en `backend/`)*

#### 3.2 Instalar dependencias de Node.js

```bash
npm install
```

#### 3.3 Iniciar el servidor de desarrollo

```bash
npm run dev
```

El frontend queda disponible en: `http://localhost:5173`

> El frontend ya tiene un **proxy configurado** que redirige automaticamente todas las peticiones `/api` al backend en `http://localhost:8000`, por lo que no necesitas configuracion adicional.

---

## Uso de la aplicacion

### URLs de acceso

| URL | Descripcion |
|-----|-------------|
| `http://localhost:5173/login` | Pagina de inicio de sesion |
| `http://localhost:5173/register` | Registro de nueva cuenta |
| `http://localhost:5173/profiles` | Seleccion de perfil |
| `http://localhost:5173/home` | Pantalla principal con carruseles |
| `http://localhost:5173/movies` | Catalogo de peliculas |
| `http://localhost:5173/series` | Catalogo de series |
| `http://localhost:5173/sports` | Contenido deportivo |
| `http://localhost:5173/kids-family` | Contenido infantil y familiar |
| `http://localhost:5173/admin` | Panel de administracion (solo staff) |
| `http://localhost:8000/api/` | API REST (referencia) |

### Flujo de uso

1. Ir a `http://localhost:5173`
2. Crear una cuenta en `/register` o iniciar sesion en `/login`
3. Seleccionar o crear un perfil
4. Navegar por el contenido desde `/home`
5. Para el panel admin: iniciar sesion con el superusuario creado con `createsuperuser` y entrar a `/admin`

---

## API REST — Endpoints disponibles

Todos los endpoints requieren autenticacion con `Authorization: Bearer <token>`, excepto los de registro y login.

### Autenticacion

```
POST   /api/auth/register/         Crear cuenta
POST   /api/auth/login/            Iniciar sesion (devuelve access + refresh)
POST   /api/auth/logout/           Cerrar sesion
GET    /api/auth/me/               Datos del usuario autenticado
POST   /api/auth/token/refresh/    Refrescar token de acceso
```

### Perfiles

```
GET    /api/profiles/              Listar perfiles del usuario
POST   /api/profiles/              Crear perfil
GET    /api/profiles/{id}/         Ver perfil
PUT    /api/profiles/{id}/         Editar perfil
DELETE /api/profiles/{id}/         Eliminar perfil
```

### Contenido (Peliculas, Series, Deportes, Categorias)

```
GET    /api/movies/                Peliculas activas (filtra: ?category=slug, ?featured=true, ?search=texto)
GET    /api/series/                Series activas
GET    /api/sports/                Deportes activos (filtra: ?is_live=true, ?sport_type=Futbol)
GET    /api/categories/            Categorias activas
GET    /api/seasons/               Temporadas (filtra: ?series=id)
GET    /api/episodes/              Episodios (filtra: ?season=id)
```

### Panel Admin (requiere is_staff=True)

```
GET    /api/admin-panel/stats/           Estadisticas del dashboard
GET    /api/admin-panel/movies/          Todas las peliculas
POST   /api/admin-panel/movies/          Crear pelicula
PATCH  /api/admin-panel/movies/{id}/     Editar pelicula
DELETE /api/admin-panel/movies/{id}/     Eliminar pelicula
# (mismo patron para: series, seasons, episodes, sports, categories, users, profiles)
```

---

## Scripts SQL para PostgreSQL

Si en el futuro deseas migrar de SQLite a PostgreSQL, los scripts estan listos en:

```
backend/database/scripts/
├── 01_create_database.sql     Crear base de datos y usuario
├── 02_create_tables.sql       Crear todas las tablas
├── 03_create_relations.sql    Constraints, triggers y relaciones
├── 04_insert_initial_data.sql Categorias y datos iniciales
└── 05_create_indexes.sql      Indices de rendimiento
```

Para usarlos en orden:

```bash
psql -U postgres -f backend/database/scripts/01_create_database.sql
psql -U flixora_user -d flixora_db -f backend/database/scripts/02_create_tables.sql
psql -U flixora_user -d flixora_db -f backend/database/scripts/03_create_relations.sql
psql -U flixora_user -d flixora_db -f backend/database/scripts/04_insert_initial_data.sql
psql -U flixora_user -d flixora_db -f backend/database/scripts/05_create_indexes.sql
```

Luego actualiza `DATABASES` en `backend/config/settings.py` con las credenciales de PostgreSQL.

---

## Notas para produccion

- Cambia `SECRET_KEY` en `backend/config/settings.py` por un valor largo y aleatorio
- Establece `DEBUG = False`
- Agrega tu dominio a `ALLOWED_HOSTS`
- Sirve los archivos estaticos con `python manage.py collectstatic`
- Usa un servidor WSGI como **Gunicorn** para el backend
- Sirve el build del frontend (`npm run build`) con **Nginx** u otro servidor web

---

## Comandos rapidos de referencia

```bash
# Backend — activar entorno y correr servidor
cd backend
venv\Scripts\Activate.ps1       # Windows PowerShell
source venv/bin/activate         # Linux/Mac
python manage.py runserver

# Backend — operaciones Django
python manage.py makemigrations  # Crear nuevas migraciones
python manage.py migrate         # Aplicar migraciones
python manage.py createsuperuser # Crear administrador
python manage.py shell           # Consola interactiva de Django

# Frontend — desarrollo y build
cd frontend
npm run dev    # Servidor de desarrollo (http://localhost:5173)
npm run build  # Build de produccion (carpeta dist/)
npm run lint   # Verificar errores de ESLint
```

---

## Licencia

Este proyecto es de uso educativo y personal.

&copy; 2026 Flixora. Todos los derechos reservados.
