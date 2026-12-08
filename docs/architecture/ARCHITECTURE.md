# Claims Management – Architecture

```text
                 +-----------------------------+
                 |            Users            |
                 |   Claimant / Claims Officer |
                 +--------------+--------------+
                                |
                                v
                 +-----------------------------+
                 |          Angular 17         |
                 |    Single-Page Application  |
                 |                             |
                 |  - Claimant journey          |
                 |  - Officer queue             |
                 |  - Dashboard                 |
                 +--------------+--------------+
                                |
                           REST / JSON
                                |
                                v
                 +-----------------------------+
                 |         Spring Boot 3       |
                 |                             |
                 |  +-----------------------+  |
                 |  |    ClaimController    |  |
                 |  |   REST API endpoints |  |
                 |  +-----------+-----------+  |
                 |              |              |
                 |  +-----------v-----------+  |
                 |  |      ClaimService     |  |
                 |  |    Business logic    |  |
                 |  +-----------+-----------+  |
                 |              |              |
                 |  +-----------v-----------+  |
                 |  |    ClaimRepository   |  |
                 |  |    Data access      |  |
                 |  +-----------+-----------+  |
                 +--------------+--------------+
                                |
                                v
                 +-----------------------------+
                 |         H2 Database         |
                 |         Claim data          |
                 +-----------------------------+
```

## Components

- **Angular 17:** Provides the claimant and claims officer user interfaces, including claim submission, claim tracking, officer queue and dashboard.
- **ClaimController:** Exposes REST API endpoints and handles incoming HTTP requests.
- **ClaimService:** Contains the claim business logic and workflow operations.
- **ClaimRepository:** Handles claim data access and persistence.
- **H2 Database:** Stores claim records.
