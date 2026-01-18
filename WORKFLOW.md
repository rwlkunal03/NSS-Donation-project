# NGO Registration & Donation System - Complete Workflow Guide

This guide provides a step-by-step walkthrough of the entire application workflow, from installation to user interactions and admin management.

## 1. System Setup
**Goal**: Get the application running locally.

1.  **Prerequisites**: Ensure Node.js is installed.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Database Setup**:
    -   The system uses a local SQLite database (`dev.db`).
    -   If it's your first time or if the database is corrupted, run:
        ```bash
        npx prisma migrate dev
        ```
4.  **Start the Server**:
    -   **Option A (Easy)**: Double-click `Run.bat` and select Option **1** (Start Server) or **2** (Dev Mode).
    -   **Option B (Manual)**: Run `npm run dev` in your terminal.
    -   The app will open automatically at [http://localhost:3000](http://localhost:3000).

---

## 2. User Journey (Donors)
**Goal**: Register, Login, and Donate.

### Step 1: Landing Page
-   Open the app in your browser.
-   You will see the Landing Page with options to **"Start Donating"** or **"Member Login"**.
-   **Action**: Click "Start Donating".

### Step 2: Registration
-   You will be redirected to the **Authentication Page** (`auth.html`).
-   Toggle to the **"Register"** mode if not already selected.
-   **Fill Form**:
    -   First Name: e.g., "Alice"
    -   Last Name: e.g., "Wonder"
    -   Email: `alice@example.com`
    -   Password: `securepassword`
-   **Action**: Click **Submit**.
-   *Success*: You are automatically logged in and redirected to the Dashboard.

### Step 3: User Dashboard
-   You are now on `dashboard.html`.
-   **Features**:
    -   **Welcome Header**: Shows your name and role (USER).
    -   **Stats**: Currently shows $0.00 donated.
    -   **Make a Donation**: A form on the right side.

### Step 4: Making a Donation
-   **Fill Form**: Enter an amount (e.g., 50).
-   **Action**: Click **Donate**.
-   **Process**:
    1.  The button changes to "Processing Payment...".
    2.  The system calls the API to `initiate` the donation (Status: PENDING).
    3.  The system simulates a Payment Gateway webhook callback (Status: SUCCESS).
    4.  After ~1.5 seconds, you will see a "Donation Successful" alert.
-   **Result**:
    -   The **Total Donated** stat updates to $50.00.
    -   The **Recent Donations** table adds a new row with Status: **SUCCESS** and a Transaction ID.

---

## 3. Admin Journey
**Goal**: View system statistics and manage users.

### Step 1: Create an Admin User (One-time Setup)
*Note: Currently, registration defaults to 'USER'. To accept 'ADMIN', you can use a tool like Postman or the provided test script.*

1.  Open `test_admin.js` in the code editor.
2.  Run `node test_admin.js` in the terminal.
3.  This script creates a random Admin user and logs their credentials to the console.

### Step 2: Admin Login
-   Go back to the browser and **Logout** if you are logged in.
-   Click **Member Login**.
-   Enter the Admin email/password generated from the script (or manually created admins).
-   **Action**: Click **Submit**.

### Step 3: Admin Features (API Level)
*Note: The current frontend `dashboard.html` is optimized for Donors. Admin features are primarily accessible via API endpoints as detailed in `API_DOCS.md`.*

-   **Get Stats**: `GET /api/donations/stats`
    -   Returns total funds raised and total user count.
-   **List All Donations**: `GET /api/donations/all`
    -   See every donation from every user.

---

## 4. Technical Workflow (Under the Hood)

### Authentication Flow
1.  **Frontend**: Sends JSON to `/api/auth/register` or `/api/auth/login`.
2.  **Backend**: Validates input using Zod -> Checks DB (Prisma) -> Hashes Password (Bcrypt) -> Generates JWT.
3.  **Response**: Returns User Object + JWT Token.
4.  **Frontend Storage**: Saves Token in `localStorage`.

### Donation Flow
1.  **Initiate (`POST /api/donations/initiate`)**:
    -   Creates a `Donation` record with status `PENDING`.
    -   Returns Donation ID.
2.  **Webhook (`POST /api/donations/webhook`)**:
    -   Simulates a secure server-to-server call from a payment provider (e.g., Stripe/PayPal).
    -   Updates `Donation` status to `SUCCESS` or `FAILED`.
    -   Logs the raw response in `PaymentLog` table for auditing.

---

## 5. Troubleshooting & Testing

-   **Tests**: Run `Run.bat` -> Option **4** to run automated integration tests (`npm test`).
-   **Reset**: If things get stuck, delete `dev.db` and run `npx prisma migrate dev` to start fresh.
-   **Logs**: Check the terminal output where `npm run dev` is running for backend error logs.
