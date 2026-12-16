# User Management System

A full-stack user management dashboard developed as an individual internship assignment. The application provides CRUD operations for managing user records through a responsive and user-friendly interface.

## Features

- Create, view, update and delete users
- Client-side and server-side validation
- Duplicate email prevention
- Debounced search by name and email
- Alphabetical sorting
- Server-side pagination
- User role and status management
- Delete confirmation dialogs
- Success and error notifications
- Loading, empty and error states
- Responsive user interface

## Tech Stack

**Frontend:** Next.js, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Zod, Axios

**Backend:** Java, Spring Boot, Spring Data JPA, Hibernate, Maven

**Database:** PostgreSQL

## Project Structure

```text
user-management/
├── backend/
│   └── src/main/java/com/usermanagement/backend/
│       ├── config/
│       ├── controller/
│       ├── dto/
│       ├── entity/
│       ├── exception/
│       ├── repository/
│       └── service/
├── frontend/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── hooks/
│       ├── lib/
│       ├── schemas/
│       ├── services/
│       └── types/
└── README.md
```

## Local Setup

### Prerequisites

- Java 21 or compatible JDK
- Node.js and npm
- PostgreSQL

### Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE user_management;
```

### Backend Setup

1. Navigate to the backend directory.
2. Copy `application-example.properties` to `application.properties`.
3. Configure your PostgreSQL username and password.
4. Start the backend:

```bash
mvnw.cmd spring-boot:run
```

Backend URL: http://localhost:8080

### Frontend Setup

1. Navigate to the frontend directory.
2. Install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env.local`.
4. Start the development server:

```bash
npm run dev
```

Frontend URL: http://localhost:3000

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/users | Retrieve paginated users |
| GET | /api/users/{id} | Retrieve a specific user |
| POST | /api/users | Create a user |
| PUT | /api/users/{id} | Update a user |
| DELETE | /api/users/{id} | Delete a user |

### Query Parameters

| Parameter | Default | Description |
|---|---|---|
| search | Empty | Search by name or email |
| page | 0 | Zero-based page number |
| size | 10 | Number of users per page |
| sortDir | asc | Name sorting direction |

## Architecture

The frontend communicates with the Spring Boot backend through REST APIs. The backend follows a layered architecture consisting of controllers, services and repositories, with PostgreSQL providing persistent storage.

DTOs, validation and centralized exception handling are used to maintain separation of concerns and consistent API responses.

## Scope

This project is an administrative-style CRUD dashboard intended for local demonstration. Authentication and authorization are outside the current assignment scope.

## Author

Soumis Jain  
B.Tech Information Technology  
SGSITS, Indore