# TaskFlow - CSE 499

## Project Overview
TaskFlow is a full-stack task management application designed to help users organize their daily activities efficiently. This project is being developed as part of the CSE 499 course requirements. The application features secure user authentication, task creation, and status tracking.

## Tech Stack
*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB (Mongoose ODM)
*   **Authentication:** JWT (JSON Web Tokens), bcrypt (for password hashing)
*   **Frontend:** React.js, HTML/CSS
*   **Testing:** Jest / Supertest

## Current Features
*   **User Authentication:** Secure registration and login endpoints with password hashing.
*   **Protected Routes:** JWT middleware ensuring only authenticated users can access task data.
*   **Task Management API:** RESTful endpoints for creating and retrieving tasks.
*   **Frontend UI:** React components for user interaction (e.g., `CreateTaskModal`).

## Sprint Progress
*   **Sprint 1-3:** Set up the initial backend architecture, including server configuration, database connection, and folder structure.
*   **Sprint 4 (W04):** Implemented User and Task models, Auth routes, Task routes, and JWT Middleware.
*   **Sprint 5 (W05):** Built the React `CreateTaskModal.jsx` component.
*   **Sprint 6 (W06):** Finalized task creation routing, integrated frontend modal with the backend API, and wrote unit tests for task endpoints.

## API Endpoints
### Authentication
*   `POST /api/auth/register` - Register a new user
*   `POST /api/auth/login` - Authenticate user and return JWT

### Tasks (Requires JWT in Authorization header)
*   `GET /api/tasks` - Retrieve all tasks for the logged-in user
*   `POST /api/tasks` - Create a new task

## Project Structure
```text
cse499/
├── components/          # React components (e.g., CreateTaskModal.jsx)
├── controllers/         # Route logic
├── middleware/          # Custom middleware (e.g., authMiddleware.js)
├── models/              # Mongoose database schemas (User.js, Task.js)
├── routes/              # Express route definitions (authRoutes.js, taskRoutes.js)
├── tests/               # Unit and integration tests
├── .env                 # Environment variables (not tracked in git)
├── server.js            # Entry point for the Express server
└── README.md