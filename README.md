# Stirring-Minds
A full-stack MERN application where users can view startup deals, claim benefits, and admins can approve or reject claims.


Features

  User
- Register & Login (JWT Authentication)
- View available startup deals
- Claim a deal (one-time only)
- See claim status (Pending / Approved)

  Admin
- Secure admin login
- View all user claims
- Approve claims (deal stays locked)
- Reject claims (deal unlocks automatically)

---

Tech Stack

Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs
- TypeScript

 Frontend
- Next.js (App Router)
- TypeScript
- Fetch API
- Framer Motion (UI animations)

---


Backend Setup

```bash
cd backend
npm install
Create .env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
Start Backend
npm run dev
Backend runs on:

http://localhost:5000
 Frontend Setup
cd frontend/startup-benefit
npm install
npm run dev
Frontend runs on:

http://localhost:3000
API Endpoints
Auth
POST /api/auth/register

POST /api/auth/login

Deals
GET /api/deals

GET /api/deals/:id

Claims
POST /api/claims

GET /api/claims/my

Admin
GET /api/admin/claims

PATCH /api/admin/claims/:id/approve

PATCH /api/admin/claims/:id/reject
