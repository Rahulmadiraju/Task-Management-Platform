<<<<<<< HEAD
# Task Management Platform

A full-stack Task Management Platform built with Node.js (Express + Prisma) for the backend and React + TypeScript for the frontend.
It allows users to manage tasks, collaborate via comments, attach files, view analytics, and supports dark mode.

### Backend

- User authentication (register, login, profile)

- Task operations (create, read, update, delete, bulk create)

- Comments (add, update, delete, list by task)

- File management (upload multiple files, download, delete)

- Analytics (task overview, user performance, trends, export)

- Security: CORS, rate limiting, input sanitization

- File validation: type & size (max 10MB)

- JWT-based authorization

- Comprehensive error handling & input validation

### Frontend

- Authentication pages (Login/Register)

- Dashboard with overview statistics

- Task list with search, filter, pagination

- Task details view

- Task creation & editing

- User profile page

- Analytics/reports page with charts

- Dark mode toggle

- Responsive design with form validation

- Drag-and-drop file uploads

- Loading, error, and empty states

## Tech Stack :
- Backend: Node.js, Express, Prisma, SQLite, JWT, Multer

- Frontend: React, TypeScript, React Router, Context API, CSS variables

- Dev Tools: Postman (API testing), Docker, VSCode

- Visualization: Charts.js or similar


## Prerequisites (Windows)
- Node.js LTS (v18 or v20 recommended)
- npm (comes with node)
- Visual Studio Code
- PowerShell (default on Windows)
- Docker Desktop


## Step-by-step Setup Instructions :

1. Clone Repository :
```
git clone https://github.com/Rahulmadiraju/Task-Management-Platform.git
cd TaskManagementPlatform
```

2. Backend Setup :
```
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
```

3. Frontend Setup :
```
cd ../frontend
npm install
npm run dev
```

## Environment Variables :

- Create .env in backend/:
    ```
    # Database
    DATABASE_URL="file:./dev.db"

    # JWT Secrets
    JWT_ACCESS_TOKEN_SECRET=youraccesssecret
    JWT_REFRESH_TOKEN_SECRET=yourrefreshsecret

    # Token expiry
    ACCESS_TOKEN_EXPIRES_IN=15m
    REFRESH_TOKEN_EXPIRES_IN=7d

    # File upload
    UPLOAD_DIR=./uploads
    MAX_FILE_SIZE_MB=10
    STORAGE_MODE=local

    # App Port
    PORT=4000
    ```

## Running Locally :

- Backend: http://localhost:4000
```
cd backend
npm run dev
```

- Frontend ( Start in a new ternimal while the Backend is running in the old terminal ): http://localhost:5173
```
cd frontend
npm run dev
```

- Use Postman to test APIs with the provided collection:
```
TASKMANAGEMENTPLATFORM/postman_collection.json
```

## Docker Setup :

1. Build & Run Containers :
    ```
    docker compose up --build
    ```
    
    - Backend: http://localhost:4000

    - Frontend: http://localhost:5173


2. Stop Containers :
    ```
    docker compose down
    ```
3. Notes :

    - Backend volumes:

            ./backend/uploads:/app/uploads

            ./backend:/app

    - Frontend served via Nginx

## API Documentation :

- Open Postman

- Import: TaskManagementPlatform.postman_collection.json

- Test all endpoints:

    - Auth: /register, /login, /profile

    - Tasks: CRUD endpoints

    - Comments: CRUD endpoints

    - Files: Upload, download, delete

    - Analytics: /analytics

## Architecture Decisions :

1. Backend Framework:

    Chosen Express.js for simplicity, flexibility, and strong community support.
Prisma ORM is used for type-safe database access and easier schema migrations.

2. Database:

    SQLite selected for local development and testing due to its zero setup overhead.
    The design is modular so that swapping to PostgreSQL or MySQL requires minimal changes (only .env and Prisma config).

3. Authentication:

    Used JWT (Access + Refresh tokens) for scalable stateless auth.
    Token expiry ensures security; refresh tokens prevent frequent logins.

4. File Storage:

    Used local file storage (./uploads) for simplicity in local environments.
    Can easily be extended to AWS S3 or similar cloud storage.

5. Frontend Architecture:


    - React + TypeScript ensures type safety and scalability.

    - Context API handles global state (theme, auth) without heavy libraries.

    - CSS variables and a ThemeContext power the Dark Mode feature.

6. API Structure:

    - Clear modular separation via controllers, routes, and middlewares.

    - Analytics endpoints grouped for dashboard use.

7. Dockerization:

    - Backend and frontend run in isolated containers.

    - Backend uses Node, frontend uses Nginx for production builds.


## Assumptions Made :

1. Each user can have multiple tasks and comments.

2. File uploads are limited to 10MB and validated for allowed MIME types.

3. Tasks contain tags as simple comma-separated strings (no tag table).

4. All file uploads are stored locally (/uploads folder).

5. Analytics endpoints return simplified aggregates, not full BI dashboards.

6. SQLite is sufficient for development and testing; a production setup would  migrate to PostgreSQL.

7. JWT secrets and database URLs will be changed before deployment.

8. No email verification or password recovery is implemented for the prototype.

9. All routes are protected by JWT auth except /register and /login.


## Test Users :

- Name : Test User
- Email : test@example.com
- Password : test1234
=======
# Task-Management-Platform
A full-stack Task Management Platform built with Node.js (Express + Prisma) for the backend and React + TypeScript for the frontend. It allows users to manage tasks, collaborate via comments, attach files, view analytics, and supports dark mode.
>>>>>>> 682d49bb9c0686f3ef3bd3560259ba64eb1f49fb
