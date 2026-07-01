# Rick & Morty Explorer

Aplicación full-stack para buscar y explorar personajes del universo Rick and Morty.

- **Frontend:** React 18 + Vite + CSS Modules
- **Backend:** Node.js + Express (proxy hacia la Rick and Morty API)

---

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior

---

## Instalación y ejecución

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env     # ajusta el puerto si es necesario
npm run dev              # servidor en http://localhost:3001
```

**Variables de entorno** (`backend/.env`):

| Variable | Valor por defecto | Descripción |
|---|---|---|
| `PORT` | `3001` | Puerto del servidor Express |
| `CORS_ORIGIN` | `http://localhost:5173` | Origen permitido para CORS |
| `RICK_AND_MORTY_API_URL` | `https://rickandmortyapi.com/api` | URL base de la API externa |

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env     # ajusta la URL del backend si cambias el puerto
npm run dev              # app en http://localhost:5173
```

**Variables de entorno** (`frontend/.env`):

| Variable | Valor por defecto | Descripción |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:3001` | URL base del backend |

---

## Scripts disponibles

### Backend

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor con recarga automática (nodemon) |
| `npm start` | Servidor en modo producción |
| `npm test` | Ejecuta los tests (Jest + Supertest) |

### Frontend

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Previsualiza el build |
| `npm test` | Ejecuta los tests (Vitest) |

---

## Endpoints del backend

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/characters?name=<texto>&page=<n>` | Lista paginada con metadatos |
| `GET` | `/characters/:id` | Detalle de un personaje |

**Códigos de respuesta:**
- `200` — éxito
- `400` — parámetro inválido (`page` o `id` no es un entero positivo)
- `404` — personaje no encontrado (solo para `/:id`)
- `500` — error inesperado del servidor

---

## Estructura del proyecto

```
avatar/
├── backend/
│   ├── src/
│   │   ├── __tests__/        # Tests de integración
│   │   ├── middleware/        # Manejador de errores
│   │   ├── routes/            # Definición de rutas
│   │   └── services/          # Llamadas a la API externa
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/        # SearchBar, CharacterList, CharacterCard,
│   │   │                      # CharacterDetail, Pagination, StatusMessage
│   │   ├── hooks/             # useDebounce (con tests)
│   │   ├── services/          # api.js (todas las llamadas HTTP centralizadas)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
├── NOTAS.md
└── README.md
```
