# Chubb Claims Management System

A web-based Claims Management System developed using **Angular 17**,
**Spring Boot 3**, and **H2 Database**.

## Technology Stack

  Layer               Technology
  ------------------- ------------------------
  Frontend            Angular 17
  Backend             Java 17, Spring Boot 3
  Database            H2 Database
  API documentation   Swagger / OpenAPI
  Communication       REST APIs (JSON)

## Project Structure

``` text
chubb-claims-management/
├── claims-frontend/       # Angular application
├── claims-backend/        # Spring Boot application
├── docs/
│   ├── architecture/
│   │   └── ARCHITECTURE.md
│   └── handbook/
│       ├── backend-handbook/
│       │   └── BACKEND-HANDBOOK.md
│       └── frontend-handbook/
│           └── FRONTEND-HANDBOOK.md
├── .gitignore
└── README.md
```

## Features

-   Claim submission and reference number generation
-   Claim search and retrieval
-   Claims dashboard
-   Claim assignment to claims officers
-   Requesting and submitting additional information
-   Claim approval and rejection
-   Claim settlement

## Application Architecture

The Angular frontend communicates with the Spring Boot backend through
REST APIs. The backend is organized into controller, service,
repository, DTO, model, and configuration layers. Claim data is stored
in an H2 database.

See [Architecture Documentation](docs/architecture/ARCHITECTURE.md) for
the architecture overview.

## Prerequisites

-   Java 17
-   Node.js and npm
-   Angular CLI compatible with Angular 17

## Running the Application

### 1. Start the backend

Open the `claims-backend` project in Spring Tool Suite (STS) or another
Java IDE and run `ClaimsApplication.java`.

The backend runs at:

`http://localhost:8080`

### 2. Start the frontend

Open a terminal in the `claims-frontend` directory and run:

``` bash
npm install
ng serve
```

Then open:

`http://localhost:4200`

## API Documentation

With the backend running, open Swagger UI:

`http://localhost:8080/swagger-ui.html`

## Database

The application uses an H2 in-memory database. Data is held while the
application is running and is reinitialized when the application
restarts.

## Documentation

-   [System Architecture](docs/architecture/ARCHITECTURE.md)
-   [Backend
    Handbook](docs/handbook/backend-handbook/BACKEND-HANDBOOK.md)
-   [Frontend
    Handbook](docs/handbook/frontend-handbook/FRONTEND-HANDBOOK.md)

------------------------------------------------------------------------

**Developed as part of the Chubb Claims Management assessment.**
