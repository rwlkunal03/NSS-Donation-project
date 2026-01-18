# NGO System API Documentation

Base URL: `http://localhost:3000/api`

## Authentication

### POST /auth/register
Register a new user or admin.
- **Body**: `{ "email": "user@example.com", "password": "password123", "firstName": "John", "lastName": "Doe", "role": "USER" }`
- **Response**: `{ "id": "...", "email": "...", "role": "USER", "profile": { ... } }`

### POST /auth/login
Login to get a JWT token.
- **Body**: `{ "email": "user@example.com", "password": "password123" }`
- **Response**: `{ "token": "ey...", "user": { ... } }`

## Donations

### POST /donations/initiate
Create a new donation intent.
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{ "amount": 100, "currency": "USD" }`
- **Response**: `{ "id": "...", "status": "PENDING", ... }`

### POST /donations/webhook
Mock endpoint to simulate Payment Gateway callback.
- **Body**: `{ "donationId": "...", "status": "SUCCESS" }`
- **Response**: Updated Donation Object.

### GET /donations/my-history
Get logged-in user's donation history.
- **Headers**: `Authorization: Bearer <token>`

### GET /donations/all (Admin)
List all donations.
- **Headers**: `Authorization: Bearer <admin_token>`

### GET /donations/stats (Admin)
Get dashboard statistics.
- **Headers**: `Authorization: Bearer <admin_token>`

## Users (Admin)

### GET /users/all
List all registered users.
- **Headers**: `Authorization: Bearer <admin_token>`

### GET /users/export-csv
Download CSV of users.
- **Headers**: `Authorization: Bearer <admin_token>`
