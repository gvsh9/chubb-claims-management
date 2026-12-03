# Architecture notes for walkthrough

```text
Claimant / Claims Officer
          |
          v
 Angular 17 single-page application
  - Claimant journey
  - Officer queue and dashboard
          |
          | REST / JSON
          v
 Spring Boot 3 application
  - ClaimController (HTTP contract)
  - ClaimService (business rules)
  - ClaimRepository (persistence abstraction)
          |
          v
      H2 database

Future event-driven extension:
Claim transaction -> transactional outbox -> Kafka -> notification / audit / reporting consumers
```

## Core domain
- Claim: claimant identity/contact, type, market, description, estimate, assessment, workflow status, assigned officer and decision information.
- ClaimStatus: SUBMITTED -> UNDER_REVIEW -> ADDITIONAL_INFO_REQUIRED -> UNDER_REVIEW -> APPROVED or REJECTED -> SETTLED (settlement is available only after approval).
- ClaimType: MOTOR or PROPERTY.

## Why one backend service?
The exercise is explicitly time-boxed. The workflows share the same claim aggregate and transactional rules, so a modular monolith is simpler to build, run and test than premature microservices. Service boundaries can be extracted when independent scaling, ownership or deployment needs justify them.

## Next production steps
1. OIDC/JWT authentication; claimant ownership and officer authorization enforced server-side.
2. MySQL/PostgreSQL, Flyway migrations, optimistic locking and indexes.
3. Document metadata plus object storage, malware scanning and access-controlled download URLs.
4. Transactional outbox and Kafka consumers with retries, dead-letter topics and idempotency.
5. Append-only audit events and trace/correlation IDs.
6. Currency-aware financial model and approved actuarial exposure definition.
7. Unit, integration, contract and end-to-end tests; CI pipeline; metrics/logging/tracing.
