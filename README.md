# My Posts App

Esta es una aplicación simple para gestionar posts con un backend en Node.js y un frontend en React. Usa Redux para el estado del frontend y PostgreSQL como base de datos.

## Qué incluye

- Backend en Node.js + Express
- Frontend en React + Redux
- Base de datos PostgreSQL
- Interfaz para crear, eliminar, listar y filtrar posts
- pgAdmin para administrar la base de datos

## Estructura principal

- `backend/` — API de Node.js
- `frontend/` — aplicación React
- `docker-compose.yml` — orquesta `db`, `pgadmin`, `backend` y `frontend`

## Cómo iniciar con Docker

Desde la raíz del proyecto:

```powershell
docker-compose up --build
```

Esto levantará los siguientes servicios:

- `db` → PostgreSQL en `localhost:5432`
- `pgadmin` → pgAdmin en `http://localhost:8080`
- `backend` → API en `http://localhost:5000`
- `frontend` → app React en `http://localhost:3000`

## Conexión a pgAdmin

Usa estas credenciales:

- Email: `admin@admin.com`
- Contraseña: `admin`

Y conecta el servidor PostgreSQL con:

- Host: `db`
- Puerto: `5432`
- Usuario: `postgres`
- Contraseña: `miPassword`

## Uso de la aplicación

- Agregar posts
- Eliminar posts
- Listar posts
- Filtrar posts por nombre localmente

## Buenas prácticas

- JSON en camelCase
- JavaScript en camelCase
- El backend usa PostgreSQL con nombres en snake_case en la base de datos

## Nota

La aplicación React carga la lista completa de posts sólo una vez al iniciar la vista. El filtrado se realiza localmente en el frontend.

## License

MIT
