# Chubb Claims Management – Backend Handbook

## 1. Overview

The backend is a Spring Boot application that exposes REST APIs for the Chubb Claims Management platform.

The code is organized into these layers:
- `config/` – application configuration.
- `controller/` – REST API endpoints.
- `dto/` – request and response data-transfer objects.
- `model/` – domain and persistence models.
- `repository/` – data access operations.
- `service/` – business logic.
- `ClaimsApplication.java` – Spring Boot application entry point.
- `src/main/resources/application.properties` – application configuration.
- `pom.xml` – Maven project configuration and dependencies.

> **Before you begin:** Check `pom.xml` for the required Java and Spring Boot versions. Check `application.properties` for the actual database type, connection settings, server port, and required environment variables. Do not assume these values.

## 2. Prerequisites

Install:
- Java JDK version required by `pom.xml`.
- Maven, unless the repository includes Maven Wrapper files (`mvnw` / `mvnw.cmd`).
- The database configured by the project, or access to it.
- Git, if cloning the repository.

Check versions:

```bash
java -version
mvn -version
git --version
```

If Maven Wrapper files are present, prefer them over a separately installed Maven.

## 3. Get the project

Clone the repository or download and extract the project ZIP. From the repository root:

```bash
cd claims-backend
```

The main application source is under `src/main/java/com/chubb/claims/`. Runtime configuration is under `src/main/resources/`.

## 4. Configure the database and application

Review:

```text
src/main/resources/application.properties
```

Identify the properties used by this project, such as:
- Database connection URL and database/schema name.
- Database username and password.
- JDBC driver and JPA/Hibernate settings.
- Server port.
- External service URLs or application-specific settings.

On a new machine:

1. Install or obtain access to the configured database.
2. Create or obtain the required database/schema if the application expects one to exist.
3. Configure the connection URL, username, and password for that environment.
4. Supply any required environment variables or external service configuration.
5. Confirm that the database is reachable from the machine running Spring Boot.

**Security:** Do not commit real passwords, API keys, tokens, or other secrets. Use environment-specific configuration or environment variables for sensitive values. Keep only safe example values in shared documentation.

Do not change database settings blindly; preserve the project's expected database and schema behavior.

## 5. Build the backend

From inside `claims-backend`, run:

```bash
mvn clean package
```

If Maven Wrapper is included, use:

**macOS/Linux**
```bash
./mvnw clean package
```

**Windows**
```bat
mvnw.cmd clean package
```

Review the build and test results. Maven creates generated output under `target/`; this directory does not need to be committed.

## 6. Start the backend

From inside `claims-backend`, run:

```bash
mvn spring-boot:run
```

If Maven Wrapper is included, use:

**macOS/Linux**
```bash
./mvnw spring-boot:run
```

**Windows**
```bat
mvnw.cmd spring-boot:run
```

Alternatively, after a successful package build, run the executable JAR generated under `target/`. Use the actual JAR filename:

```bash
java -jar target/<generated-jar-name>.jar
```

Keep the terminal open. Review startup logs and confirm the server has started on the configured port.

## 7. Verify the backend

1. Confirm Spring Boot starts without configuration or database errors.
2. Check startup logs for the configured server port.
3. Use the project's existing API requests, Postman collection, or frontend to exercise endpoints.
4. Verify the existing claim workflow: submit a claim, retrieve claims, assign a claim, request additional information, record the claimant's response, and complete the supported decision and settlement actions.
5. Review API responses and backend logs for errors.

Use endpoint paths, HTTP methods, and payload formats defined in the project's controllers and DTOs. This handbook does not invent endpoint URLs or request bodies.

## 8. Frontend and API integration

The Angular frontend must be configured to call the backend's reachable base URL.

For local development, both applications may run on the same machine using localhost if the configured ports match. If they run on separate machines:
- Configure the frontend with the backend machine's reachable address.
- Ensure network/firewall rules allow the connection.
- Ensure backend CORS configuration permits the frontend origin, if applicable.

Check actual controller mappings and frontend API service configuration rather than assuming default ports or endpoint paths.

## 9. Troubleshooting

### Java version error
Install the JDK version required by `pom.xml`, and confirm `JAVA_HOME` and PATH point to that installation.

### Maven command is not recognized
Install Maven or use the Maven Wrapper if included.

### Database connection failure
Confirm the database is running and reachable. Check the JDBC URL, database/schema name, username, password, and driver dependency. Review the first database-related exception in the logs.

### Port is already in use
Stop the process using the configured port or change the server port through the project's supported environment configuration.

### API calls fail
Confirm the backend is listening on the expected port. Check controller mappings, HTTP method, request body, DTO validation, backend logs, frontend API URL, and CORS configuration.

## 10. Fresh-machine notes

- Do not commit `target/` or compiled `.class` files.
- Keep `pom.xml` and any Maven Wrapper files in version control.
- Do not commit credentials or machine-specific configuration.
- Ensure the configured database is available before testing database-backed APIs.
- Use the Frontend Handbook to install and run the Angular application.

---

**Related documentation:** [Frontend Handbook](../frontend/FRONTEND-HANDBOOK.md) · [System Architecture](../architecture/ARCHITECTURE.md)
