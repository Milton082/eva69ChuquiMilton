# Matrícula vehicular

Aplicación para registrar vehículos y consultar los registros guardados en SQLite.

## Requisitos

- Node.js
- npm

## Ejecutar el backend

Desde la raíz del repositorio, instala las dependencias y arranca la API:

```powershell
npm install
npm run dev
```

La API queda disponible en `http://localhost:3000`. También se puede iniciar sin modo de desarrollo con `npm start`.

## Ejecutar el frontend

Abre otra terminal, entra a la carpeta `frontend` e instala sus dependencias:

```powershell
cd frontend
npm install
npm start
```

Angular queda disponible en `http://localhost:4200`. El proxy de desarrollo envía las solicitudes de `/vehiculos` a la API.

## Rutas de la API

- `GET /vehiculos`: consulta los vehículos registrados.
- `POST /vehiculos`: registra un vehículo y devuelve el impuesto y el código calculados.

La base de datos SQLite se crea localmente al iniciar el backend. El esquema está en `schema.sql`.
