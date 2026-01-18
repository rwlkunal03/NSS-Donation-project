# NGO Registration & Donation System

A robust, clean-architecture backend for managing NGO registrations and donations.

## Features
- **Clean Architecture**: Layered design (Controllers, Services, Repositories).
- **Secure Auth**: JWT, Bcrypt, Role-based Access Control (RBAC).
- **Donations**: Separate flow from registration. Mock Payment Gateway integration.
- **Admin Dashboard**: View stats, export users to CSV.
- **Database**: SQLite (configured for local dev), easily switchable to PostgreSQL.

## How to Run
1. **Prerequisites**: Node.js installed.
2. **Setup**:
   - Open this folder in terminal.
   - Run `npm install` (if not already installed).
   - Run `npx prisma migrate dev` (if DB needs reset).
3. **Start**:
   - Double click `Run.bat` and choose Option 1.
   - OR run `npm run dev`.

## Project Structure
- `src/controllers`: Request handlers.
- `src/services`: Business logic.
- `src/middlewares`: Auth and validation.
- `src/utils/prisma.ts`: Database client.
- `prisma/schema.prisma`: Database schema.

## API Usage
Import `API_DOCS.md` into Postman or read directly.
The server runs on port 3000 by default.
