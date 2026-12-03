# Chubb APAC Claims Management Platform (Assessment Prototype)

A runnable full-stack prototype based on the supplied take-home assessment. It provides a shared Angular application with claimant and claims-officer views, backed by Java 17 / Spring Boot REST APIs and an H2 database.

## Included
- Claim submission with a generated claim reference
- Claimant lookup by email and claim tracking
- Officer queue and dashboard metrics
- Claim assignment, additional-information request and response
- Approve / reject decisions and settlement transition
- Outstanding exposure calculation for unresolved claims
- Swagger UI and H2 console
- Seeded demonstration claims

## Architecture and choices
- **Angular 17** is the single frontend for both personas. The portal selector is a demo persona switch, not production authentication.
- **Spring Boot 3.3 / Java 17** contains REST controllers, service-layer business rules, Spring Data JPA persistence, request validation and centralized exception handling.
- **H2 in-memory** keeps local startup simple. Data resets when the backend restarts. A production version should use MySQL/PostgreSQL with migrations (Flyway/Liquibase).
- **REST** is used for interactive commands and queries that need an immediate response.
- **Kafka is deliberately not included in this time-boxed prototype.** A production extension would publish events such as `ClaimSubmitted`, `AdditionalInformationRequested`, `ClaimApproved` and `ClaimRejected` from a transactional outbox. Consumers could handle notifications, audit/reporting projections and integrations asynchronously. Do not publish directly before the database transaction commits; use an outbox or after-commit publisher to avoid lost/inconsistent events.
- Outstanding exposure is the sum of assessed amount (when present), otherwise estimated amount, for claims in `SUBMITTED`, `UNDER_REVIEW` or `ADDITIONAL_INFO_REQUIRED`. It is a simple demonstration metric, not an actuarial reserve calculation.

## Requirements
- Java 17+
- Maven 3.8+
- Node.js 18.13+ and npm

## Run backend
```bash
cd claims-backend
mvn spring-boot:run
```
Backend: http://localhost:8080
Swagger: http://localhost:8080/swagger-ui.html
H2 console: http://localhost:8080/h2-console (JDBC URL `jdbc:h2:mem:claimsdb`, user `sa`, blank password)

## Run frontend (new terminal)
```bash
cd claims-frontend
npm install
npm start
```
Frontend: http://localhost:4200

## Demo flow
1. Open the Angular app. It defaults to the officer workspace and shows seeded claims.
2. Select a claim and assign it to the demo officer.
3. Request additional information, or approve/reject it with an assessed amount and reason.
4. To test claimant functionality, switch to Claimant portal, submit a claim using an email address, then enter the same email in the lookup box.
5. When an officer requests information for a claim, look it up using the claimant email and submit the requested information.
6. Approve a claim and then mark it settled.

## Main API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/claims` | Submit a claim |
| GET | `/api/claims` | Officer claim queue |
| GET | `/api/claims/{id}` | Claim details |
| GET | `/api/claims/reference/{ref}` | Lookup by reference |
| GET | `/api/claims/mine?email=` | Claimant's claims |
| PUT | `/api/claims/{id}/assign?officer=` | Assign claim |
| POST | `/api/claims/{id}/request-info` | Request more information |
| POST | `/api/claims/{id}/additional-info` | Claimant responds |
| POST | `/api/claims/{id}/decision/approve` | Approve claim |
| POST | `/api/claims/{id}/decision/reject` | Reject claim |
| POST | `/api/claims/{id}/settle` | Settle approved claim |
| GET | `/api/dashboard` | Workload and exposure metrics |

## Example create request
```json
{
  "claimantName": "Alex Tan",
  "email": "alex@example.com",
  "type": "MOTOR",
  "description": "Rear-end collision at a traffic signal.",
  "market": "Malaysia",
  "estimatedAmount": 8500.00
}
```

## Important limitations to explain honestly
This is an assessment prototype, not a production insurance system. It has no real login/authorization, document upload/storage, malware scanning, payment integration, policy coverage validation, fraud detection, multi-currency conversion, audit trail, Kafka broker, or production database. The claimant endpoint uses email as a demo lookup key and must be protected by authenticated identity in a real system. Officer actions must be protected by role-based authorization. Add integration/unit tests, database migrations, observability and idempotency before production.
