# College Management System

A full-stack local College Management System built with **Spring Boot (Java 21)** on the
backend and **React** on the frontend, backed by **MySQL**. Built to satisfy the full
project brief: student/faculty/department/course management, enrollment, attendance,
examinations & results, fee management, and role-based dashboards for Admin, Faculty,
and Student.

> This project is designed to run **entirely locally** — no cloud services required.

---

## 1. Tech Stack

| Layer      | Technology |
|------------|------------|
| Backend    | Java 21, Spring Boot 3.3, Spring Data JPA (Hibernate), Spring Security + JWT, Maven |
| Frontend   | React 18, React Router 6, Axios, Bootstrap 5 |
| Database   | MySQL 8 |
| API Docs   | springdoc-openapi (Swagger UI) |

---

## 2. Project Structure

```
cms/
├── backend/                # Spring Boot application
│   ├── pom.xml
│   └── src/main/java/com/cms/
│       ├── config/         # Security config, CORS, data seeding
│       ├── controller/     # REST controllers (one per module)
│       ├── dto/            # Request/response DTOs
│       ├── entity/         # JPA entities
│       ├── exception/      # Global exception handling
│       ├── repository/     # Spring Data JPA repositories
│       ├── security/       # JWT filter, utils, user details
│       └── service/        # Service interfaces + impl
├── frontend/                # React application
│   └── src/
│       ├── api/            # Axios instance (base URL, interceptors)
│       ├── components/     # Shared UI (Sidebar, Layout, modals, etc.)
│       ├── context/        # AuthContext (JWT session state)
│       ├── pages/           # One page per module
│       ├── routes/          # PrivateRoute guard
│       └── services/        # One API service file per module
├── database/
│   └── schema.sql          # MySQL DDL script (manual/reference use)
└── README.md
```

---

## 3. Prerequisites

- **JDK 21**
- **Maven 3.9+** (or use the included wrapper if you generate one via `mvn -N wrapper:wrapper`)
- **Node.js 18+** and **npm**
- **MySQL 8** running locally

---

## 4. Database Setup

1. Start your local MySQL server.
2. You do **not** need to run `database/schema.sql` manually — the backend is configured with
   `spring.jpa.hibernate.ddl-auto=update`, so Hibernate will create the `college_management_db`
   database and all tables automatically on first run, and it will also seed the three roles
   (`ADMIN`, `FACULTY`, `STUDENT`) and a default admin account.
3. If you prefer to provision the schema yourself first (e.g. for inspection or to seed sample
   data), run:
   ```bash
   mysql -u root -p < database/schema.sql
   ```

**Default admin login:** `admin` / `Admin@123` (created automatically on first backend startup)

---

## 5. Backend Setup & Run

1. Open `backend/src/main/resources/application.properties` and update the MySQL
   `username` / `password` to match your local MySQL setup (defaults to `root` / `root`).
2. From the `backend/` folder:
   ```bash
   cd backend
   mvn clean install
   mvn spring-boot:run
   ```
3. The API will be available at **http://localhost:8080**.
4. Swagger UI (interactive API docs): **http://localhost:8080/swagger-ui.html**

### Key configuration (`application.properties`)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/college_management_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
app.jwt.secret=...             # change this for anything beyond local dev
app.cors.allowed-origins=http://localhost:3000
```

---

## 6. Frontend Setup & Run

1. From the `frontend/` folder:
   ```bash
   cd frontend
   npm install
   npm start
   ```
2. The app opens at **http://localhost:3000** and talks to the backend at
   `http://localhost:8080/api` (configurable via `frontend/.env` →
   `REACT_APP_API_BASE_URL`).
3. Log in with the seeded admin account (`admin` / `Admin@123`), then use the
   **Department → Faculty → Course → Student → Enrollment** flow to populate data,
   after which Attendance, Examination, and Fees become usable.

---

## 7. Suggested Workflow After First Login

1. **Departments** — create at least one department (e.g. Computer Science / CSE).
2. **Faculty** — add faculty members, assigning each to a department.
3. **Courses** — create courses under a department and assign a faculty member.
4. **Students** — add students under a department.
5. **Enrollment** — enroll students into courses.
6. **Attendance** — mark daily attendance per course roster.
7. **Examination** — create exams per course, enter marks, view semester results.
8. **Fees** — create fee records per student per semester, record payments, view dues.
9. **Dashboard / Reports** — view summary statistics and per-department breakdowns.

---

## 8. Authentication & Roles

- Auth uses **JWT** (stateless). Every protected request must send
  `Authorization: Bearer <token>`.
- Three roles: `ADMIN`, `FACULTY`, `STUDENT` — enforced both in Spring Security
  (`SecurityConfig`) and in the React route guards (`PrivateRoute`).
- New non-admin accounts (faculty/student) are created together with their profile
  record via the Faculty/Student management screens (this creates the linked `User`
  row + role automatically). `/api/auth/register` is also available directly for
  scripted/API-based account creation.

---

## 9. API Overview

All endpoints are prefixed with `/api`. See `postman_collection.json` for a ready-to-import
collection, or Swagger UI for live, interactive documentation.

| Module        | Base path              |
|---------------|-------------------------|
| Auth          | `/api/auth`             |
| Departments   | `/api/departments`      |
| Students      | `/api/students`         |
| Faculty       | `/api/faculty`          |
| Courses       | `/api/courses`          |
| Enrollments   | `/api/enrollments`      |
| Attendance    | `/api/attendance`       |
| Exams         | `/api/exams`            |
| Marks         | `/api/marks`            |
| Fees/Payments | `/api/fees`             |
| Dashboard     | `/api/dashboard/summary`|

---

## 10. Notes / Known Simplifications

- Photo upload for student profiles is stored as a URL string (`photoUrl`) rather than
  binary file upload — wiring a multipart upload endpoint is a natural next step (see
  bonus features in the original brief).
- PDF/Excel export, ID card generation, timetable, library, and notice board are the
  optional **bonus features** from the brief and are not implemented in this baseline;
  the layered architecture (controller → service → repository) makes them
  straightforward to add as new modules following the same pattern as the existing ones.
- `ddl-auto=update` is convenient for local development; for a "frozen" schema, switch
  to `ddl-auto=validate` and rely solely on `database/schema.sql`.

---

## 11. Deliverables Checklist (per brief)

- [x] Spring Boot backend source code
- [x] React frontend source code
- [x] MySQL database script (`database/schema.sql`)
- [x] README with setup instructions (this file)
- [x] API collection (`postman_collection.json`)
- [x] ER diagram (`database/ER_DIAGRAM.md` — Mermaid source, view on GitHub or mermaid.live)
- [ ] Screenshots of all major modules — capture after running the app locally
- [ ] Project demonstration — record after running the app locally
