# NGO System Architecture & Design Report

## System Overview
This backend system handles User/Admin registration and Donation management for an NGO. It distinguishes strictly between "User Identity" and "Donation Transactions", ensuring data integrity even if payments fail.

## Architecture
The system follows a **Layered Architecture** (Controller-Service-Repository pattern) to separate concerns:
1.  **Presentation Layer (Controllers)**: Handles HTTP requests, input validation (Zod), and response formatting.
2.  **Business Logic Layer (Services)**: Contains the core rules (hashing passwords, calculating stats, verifying payments).
3.  **Data Access Layer (Prisma)**: Uses Prisma ORM to interact with the database safely and efficiently.

## Database Schema (Normalized)
-   **User**: Central identity. Stores `email`, `password_hash`, `role`.
-   **Profile**: Separate table for PII (Name, Address) - allows lightweight auth without loading full profile.
-   **Donation**: Transactional record. Status driven (`PENDING` -> `SUCCESS`/`FAILED`). Linked to User optional (but enforced for this flow).
-   **PaymentLog**: Audit trail. Capture raw JSON from payment gateways for debugging.

## Key Design Decisions
1.  **SQLite for Local / Postgres for Prod**: Used SQLite for the deliverable to ensure "Run-ability" without external deps, but using Prisma makes switching to Postgres a 1-line config change.
2.  **Mock Payment Gateway**: Implemented a simulation. In real life, payment intent is created, then User is redirected to Stripe/Razorpay. The Gateway calls back a Webhook. We simulated this via the `dummy-webhook` endpoint.
3.  **Separation of Concerns**: User registration is independent of Donation. A user can exist without donating. A donation is a record linked to a user.

## Security
-   **Passwords**: Hashed with bcrypt (salt rounds 10).
-   **Tokens**: JWT with expiration.
-   **Role Guards**: Middleware protects Admin routes.
-   **Validation**: Zod prevents injection and bad data.

## Future Improvements
-   **Email Notifications**: Integrate SendGrid/SES on successful donation.
-   **Recurring Donations**: Stripe Subscriptions.
-   **KYC**: Document upload for high-value donors.
