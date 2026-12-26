# TaskFlow – MERN Stack Task Management Application

TaskFlow is a full-stack task management application developed for the Frigga Cloud Labs Software Developer Internship Assessment. It helps users organize daily activities by creating, updating, tracking, searching and managing tasks.

The application uses MongoDB for persistent storage and a React frontend connected to a Node.js and Express backend.

## Features

- Dashboard displaying total, pending, in-progress and completed tasks.
- Create, edit and delete tasks.
- Task title, description, due date, status and priority.
- Search tasks by title or description.
- Filter tasks by status and priority.
- Update task status directly from task cards.
- Light and dark themes.
- Responsive user interface.
- MongoDB database integration.
- Backend error handling and input validation.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Database |
| Mongoose | Database modelling |
| CSS | UI styling |
| Lucide React | Icons |

## Project Architecture

The application follows a three-layer architecture:

1. **Frontend:** React application for displaying and managing tasks.
2. **Backend:** Express and Node.js REST API for processing requests.
3. **Database:** MongoDB for storing task information.

### Project Structure

```text
TaskFlow-MERN/
│
├── client/
│   └── src/
│       ├── components/
│       │   ├── TaskForm.jsx
│       │   └── TaskCard.jsx
│       ├── services/
│       │   └── taskService.js
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   └── server.js
│
├── screenshots/
├── .github/
├── FRONTEND-REVIEW.md
├── SECURITY-REVIEW.md
├── README.md
└── .gitignore
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

The GET tasks endpoint supports search and filtering using query parameters such as `search`, `status` and `priority`.

## Installation and Setup

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/lalitha2411/TaskFlow-MERN-Assessment.git
cd TaskFlow-MERN-Assessment
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB value with your own connection string. Never upload this file or expose database credentials.

Start the backend:

```bash
npm run dev
```

Backend address:

`http://localhost:5000`

### 3. Frontend Setup

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite local URL:

`http://localhost:5173`

## Testing

The following checks should be performed before final submission:

- API health endpoint.
- Creating and viewing tasks.
- Editing existing tasks.
- Deleting tasks.
- Updating task status.
- Searching and filtering tasks.
- Switching between light and dark themes.
- Refreshing the application to verify database persistence.
- Handling invalid inputs and backend connection errors.

No automated test suite is currently included. Manual test results should be recorded after verification.

## CodeZero Development Activities

CodeZero AI IDE was used to review and analyze the TaskFlow application during development.

### Activity 1 – Project Architecture Analysis

- Reviewed the React, Express and MongoDB architecture.
- Identified the responsibilities of frontend components, backend routes, controllers and database models.
- Examined the task creation and management workflow.
- Independently checked the application structure and local application startup.

**Outcome:** Improved understanding of the application's architecture and request flow.

### Activity 2 – Backend Security Review

- Asked CodeZero to inspect backend validation, API error handling and security practices.
- Identified potential issues involving request validation, search input, error messages and database schema requirements.
- Saved the findings in `SECURITY-REVIEW.md`.
- Reviewed the suggested improvements.

**Outcome:** Identified backend security improvements that require implementation and testing.

### Activity 3 – Frontend Accessibility and Usability Review

- Reviewed React components and CSS styling.
- Identified accessibility issues involving button labels, keyboard navigation, modal behavior and dynamic messages.
- Reviewed possible contrast, mobile usability and date-formatting problems.
- Saved the findings in `FRONTEND-REVIEW.md`.

**Outcome:** Identified frontend improvements to make the application more accessible and user-friendly.

## Screenshots and Demo

Application screenshots will be added to the `screenshots/` folder.

Suggested screenshots:
1. Main dashboard.
2. Create task form.
3. Task list with different priorities and statuses.
4. Search and filter functionality.
5. Dark theme.

## Known Limitations

- The current version is a single-workspace task manager.
- User authentication and multi-user permissions are not included.
- Automated testing is not configured.
- Backend security review findings still require implementation and verification.
- Frontend accessibility improvements identified during review are not yet implemented.
- Production deployment is not yet configured.

## Security Notes

- MongoDB credentials are stored in the local `server/.env` file.
- Environment files and `node_modules` are excluded through `.gitignore`.
- Production deployment requires secure environment variables and an appropriate frontend origin configuration.

## GitHub Repository

[TaskFlow-MERN-Assessment](https://github.com/lalitha2411/TaskFlow-MERN-Assessment)

