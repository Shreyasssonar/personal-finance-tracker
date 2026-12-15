# Phase 1 — Foundation and safe migration

## Product direction
Build one codebase that remains a strong portfolio project and can evolve into a multi-user SaaS. Keep the existing React application running while the new API and PostgreSQL data layer are introduced incrementally.

## Decisions
- Frontend: retain React 18 and React Router for this phase; modernize UI without a framework rewrite.
- Authentication: keep Firebase Authentication temporarily so existing users can still sign in.
- Financial data: introduce PostgreSQL + Prisma as the target system.
- Identity bridge: store the Firebase UID as a unique external identity on the PostgreSQL User record. The API must verify Firebase ID tokens before serving user data.
- Currency: default new profiles to INR, but store currency per user.
- Money: use PostgreSQL Decimal, never JavaScript floating-point arithmetic for persisted amounts.

## Data preservation rules
1. Do not delete, rename, or overwrite the existing Firestore project or collections.
2. Take a Firestore export/backup before any migration.
3. Keep Firebase Auth enabled during the transition; do not recreate user accounts.
4. Import Firestore documents with their original document IDs in legacyDocumentId so imports are idempotent.
5. Reconcile user counts, transaction counts, income totals, expense totals, and date ranges before switching reads to PostgreSQL.
6. Keep Firestore read-only as a rollback source for an agreed observation period after cutover.
7. Never put service-account keys, database passwords, or production secrets in Git.

## Phase 1 work
- Add a typed Express API scaffold with health/configuration endpoints.
- Add Prisma PostgreSQL models for users and transactions.
- Define a safe migration strategy and required environment variables.
- Keep the existing frontend deployment and Firebase data path unchanged until the API is secured and tested.

## Next implementation steps
1. Provision PostgreSQL and run Prisma migrations in a non-production environment.
2. Add Firebase Admin token verification middleware; reject requests without a valid bearer token.
3. Add a transactional, idempotent Firestore export/import utility with dry-run and reconciliation output.
4. Add API endpoints for profile and transaction CRUD with server-side ownership checks and Zod validation.
5. Update the frontend data layer behind a feature flag; test with a small account before enabling PostgreSQL reads.
6. Cut over only after reconciliation passes and a rollback procedure is tested.

## Not included yet
No production database has been provisioned, no Firestore data has been copied, no authentication flow has been changed, and no production traffic has been redirected by this branch.
