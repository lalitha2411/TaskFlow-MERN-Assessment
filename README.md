# TaskFlow – MERN Task Management Application

TaskFlow is a small full-stack task manager built for the Frigga Cloud Labs technical assessment. It lets a user create, view, edit, delete, search, filter and update the status of tasks. Data is stored in MongoDB.

## Features
- Dashboard counts for total, pending, in-progress and completed tasks.
- Create, edit and delete tasks.
- Task title, description, due date, status and priority.
- Search by task title or description.
- Filter by status and priority.
- Update task status directly from a task card.
- Responsive light/dark interface (theme preference stored in browser local storage).
- Server-side validation, JSON error responses and not-found handling.

## Technology stack
- MongoDB and Mongoose – persistent data storage.
- Express.js and Node.js – REST API.
- React and Vite – frontend.
- CSS and Lucide React – interface and icons.

## Architecture
`client` is the React application. It calls the Express REST API through `client/src/services/taskService.js`.
`server` contains routes, controllers, the Mongoose model, database connection and error middleware.

API routes:
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks; optional `search`, `status`, `priority` query parameters |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

## Prerequisites
- Node.js 20 or later and npm.
- A MongoDB Atlas cluster or local MongoDB instance.
- Git.

## Installation and execution

### 1. Backend
Open a terminal in the project root:

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and replace `MONGODB_URI` with your own MongoDB connection string. Keep the database password private; never commit `.env`.

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal in the project root:

```bash
cd client
npm install
```

Optionally copy `.env.example` to `.env` and set `VITE_API_URL` if the backend is not at `http://localhost:5000/api`.

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Testing checklist
Run the application and verify:
1. API health endpoint returns `{ "status": "ok", "service": "TaskFlow API" }`.
2. Create a task with a title and confirm it appears after refresh.
3. Try submitting a blank title and confirm validation prevents it.
4. Edit a task and verify the changes persist.
5. Change a task's status and verify the dashboard counts update.
6. Search by title/description and filter by status/priority.
7. Delete a task and verify it disappears.
8. Stop the backend and verify the frontend displays a connection error.

No automated test suite is included in this starter delivery; record actual test results before submission.

## Screenshots / demo
Add your own screenshots to `screenshots/` after running the application. Suggested captures: dashboard with tasks, create-task dialog, filtered results and dark mode. Add a short screen recording link here if available.

## Code0 development activities
The assessment requires use of the Code0 VS Code extension. Use Code0 during your actual development and complete this log truthfully. Do not claim a prompt, generated code or verification that you did not perform.

| Activity | What I asked Code0 to help with | What I independently checked | Final outcome |
|---|---|---|---|
| 1. API implementation | [Record your actual prompt] | [Routes, status codes, API response] | [Actual result] |
| 2. Database model | [Record your actual prompt] | [Required fields, enums, MongoDB persistence] | [Actual result] |
| 3. React UI | [Record your actual prompt] | [Create/edit form and responsive layout] | [Actual result] |
| 4. Validation and errors | [Record your actual prompt] | [Invalid input and error responses] | [Actual result] |
| 5. Debugging/testing | [Record your actual prompt] | [Reproduced issue and retested fix] | [Actual result] |

## Known limitations
- This assessment version is a single-workspace task manager; it does not include user registration, login or multi-user permissions.
- No automated test suite is included.
- Deployment is not configured; local execution instructions are provided.
- Due dates are stored as dates; timezone display may vary by browser.

## Security notes
- Keep the MongoDB URI in `server/.env`, which is ignored by Git.
- Do not publish credentials, API keys or database passwords.
- Configure `CLIENT_URL` to your deployed frontend origin before production deployment.
