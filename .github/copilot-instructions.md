# TaskFlow Repository Instructions

## Project layout

- `client/` is a React 18 + Vite frontend.
- `server/` is an Express API with Mongoose/MongoDB persistence.
- Run both applications separately in the repository root.
- The frontend calls the backend through `client/src/services/taskService.js`; do not duplicate fetch/error logic in components.

## Setup and environment

Prerequisites: Node.js 20+, npm, and MongoDB (local or Atlas).

Backend:

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Set `MONGODB_URI` in `server/.env`. Optional variables are `PORT` (default `5000`) and `CLIENT_URL` (default `http://localhost:5173`). Never commit `server/.env`.

Frontend:

```powershell
cd client
npm install
Copy-Item .env.example .env
```

Set `VITE_API_URL` when the API is not at `http://localhost:5000/api`.

## Build and run commands

Backend development server:

```powershell
cd server
npm run dev
```

Backend production-style start:

```powershell
cd server
npm start
```

Frontend development server:

```powershell
cd client
npm run dev
```

Frontend production build:

```powershell
cd client
npm run build
```

Preview a completed frontend build:

```powershell
cd client
npm run preview
```

There is no lint script or automated test runner, and there are no test files or test configuration. For a focused smoke check, start MongoDB and both applications, then run:

```powershell
Invoke-RestMethod http://localhost:5000/api/health
```

The expected response is:

```json
{"status":"ok","service":"TaskFlow API"}
```

## Architecture

- `server/server.js` loads environment variables, enables JSON/CORS, mounts task routes, and starts the server only after `connectDB()` succeeds.
- `server/routes/taskRoutes.js` exposes the REST routes and maps each route to a controller function.
- `server/controllers/taskController.js` validates API input, builds Mongoose filters, and returns JSON responses.
- `server/models/Task.js` defines the `title`, `description`, `status`, `priority`, `dueDate`, and timestamps fields.
- `server/middleware/errorMiddleware.js` supplies route-not-found and shared error responses, including invalid MongoDB IDs and validation errors.
- `client/src/App.jsx` owns task-list state, search/filter state, dashboard counts, theme state, and create/edit/delete operations.
- `client/src/components/TaskForm.jsx` handles create/edit form state and sends normalized values to `App.jsx`.
- `client/src/components/TaskCard.jsx` renders task data and status actions.
- `client/src/services/taskService.js` is the only frontend HTTP client and maps backend API errors to JavaScript `Error` objects.
- `client/vite.config.js` enables the React plugin. `npm run build` emits the production bundle to `client/dist/`, which is ignored by Git.

REST API:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/tasks` | List tasks with optional `search`, `status`, and `priority` parameters |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:id` | Partially update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Key conventions

- Both packages use ES modules (`import`/`export`); do not introduce CommonJS-style imports.
- `server` code follows the route -> controller -> Mongoose model flow. Keep route definitions thin and put database/business behavior in `taskController.js` or reusable model middleware.
- API mutations use PATCH for partial updates. `updateTask` only copies allowlisted fields from the request body.
- Task status values are exactly `Pending`, `In Progress`, and `Completed`; priority values are exactly `Low`, `Medium`, and `High`.
- Keep controller validation and Mongoose enum constraints consistent when changing allowed statuses or priorities.
- API errors return JSON `{ "message": "..." }`. Preserve not-found, validation, and server error behavior in `errorMiddleware.js`.
- Frontend `taskService.list()` omits `"All"` filter values and creates URL query parameters from the remaining filters.
- Search is server-side and case-insensitive across task title and description. The frontend debounces task reloads by 250 ms after search/filter state changes.
- The frontend stores only the theme preference in `localStorage` under `taskflow-theme`; task data is fetched from MongoDB.
- Due dates are ISO date strings in the form UI and Mongoose `Date` values in the API/model. Be aware that browser timezone formatting can affect display.
- Frontend network failures from `taskService` should remain user-visible through the existing `App.jsx` error banner and form error state.
- This project has no authentication or per-user access model. Do not assume tasks are scoped to a user.
