# AI Working Journal

The assessment explicitly asks for a running log of AI use. Keep this file truthful and update it while you work. The entries below describe the starter implementation generated for this project; add your own prompts, decisions, corrections and tests rather than claiming work you did not perform.

| Topic | AI suggestion / output | Accepted, challenged or changed | Your reasoning / verification |
|---|---|---|---|
| Architecture | Single Angular application with claimant and officer workspaces; Spring Boot REST backend | Accepted for the time-boxed prototype | Keeps the two user journeys in one frontend as requested. |
| Backend language | Java 17 / Spring Boot | Accepted | Fits one of the two permitted backend choices and allows demonstration of Java/Spring skills. |
| Persistence | H2 in-memory database | Accepted as a local-demo shortcut | Easy to run; replace with a managed relational database and migrations for production. |
| Communication | REST for user-facing commands and queries; Kafka as a future event integration | Kafka deferred | Explain the trade-off and transactional-outbox design; do not claim Kafka is implemented. |
| Exposure metric | Sum assessed amount, otherwise estimated amount, for unresolved claims | Accepted as simplified metric | Validate whether business wants gross incurred exposure, reserve, recoveries, currency normalization or other accounting rules. |
| Security | Demo role selector and email-based claimant lookup | Challenged / known limitation | Not authentication. Production requires identity provider, JWT/OIDC and server-side role/ownership checks. |

## Manual verification checklist
- [ ] Start backend and confirm seeded claims appear.
- [ ] Submit a new motor claim and record generated reference.
- [ ] Submit a property claim.
- [ ] Look up claimant claims with the same email.
- [ ] Assign a claim and confirm status changes to UNDER_REVIEW.
- [ ] Request additional information and submit a response.
- [ ] Approve and reject different claims with reason and assessed amount.
- [ ] Settle an approved claim; verify settling a non-approved claim is rejected.
- [ ] Compare dashboard counts and outstanding exposure with the claim list.
- [ ] Review the code and be prepared to explain every submitted line.
