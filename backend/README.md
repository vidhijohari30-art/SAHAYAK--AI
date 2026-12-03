# Sahayak AI — Backend & Full-Stack Setup Guide

Tagline: **The Right Help, At The Right Time.**

This backend provides REST APIs, MongoDB persistence via Mongoose, JWT + bcrypt authentication, Google Gemini AI multilingual triage, deterministic emergency safety rules, a location-aware organization recommendation engine, request tracking with audit history, human escalation management, and an administrator console.

---

## 1. Prerequisites

- **Node.js** v18+ (tested with Node v24.14.1)
- **MongoDB** (local MongoDB Community Server OR a free MongoDB Atlas cluster)
- **Google Gemini API Key** (from Google AI Studio)

---

## 2. Obtaining Required Credentials

### MongoDB URI (`MONGODB_URI`)
- **Local MongoDB**: `mongodb://127.0.0.1:27017/sahayak_ai`
- **MongoDB Atlas (Cloud)**:
  1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free M0 cluster.
  2. Create a database user and whitelist your IP (or `0.0.0.0/0` for development).
  3. Copy the connection string: `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/sahayak_ai?retryWrites=true&w=majority`.

### Google Gemini API Key (`GEMINI_API_KEY`)
1. Go to [Google AI Studio](https://aistudio.google.com/apikey).
2. Click **Create API Key**.
3. Copy the key into `backend/.env` as `GEMINI_API_KEY=...`.
   **Never commit `backend/.env` or put your Gemini key in frontend files.**

---

## 3. Installation & Configuration

### Backend Setup

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and fill in your credentials:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/sahayak_ai
JWT_SECRET=replace_with_a_long_random_secret_string
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_google_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
CLIENT_URL=http://localhost:5173
NODE_ENV=development
EMERGENCY_HELPLINE_IN=112
WOMEN_HELPLINE_IN=1091
CHILD_HELPLINE_IN=1098
AMBULANCE_HELPLINE_IN=108
```

### Seed Demo Organizations (Clearly Marked as `Demo`)

```bash
cd backend
npm run seed
```

### Create an Administrator Account Securely

No admin credentials are hardcoded in the source code. Run:

```bash
cd backend
npm run create-admin
```

Follow the prompts for Name, Email, Phone Number, and Password.

### Frontend Setup

From the project root (`c:\Users\vidhi\Desktop\emergency support`):

Copy `.env.example` to `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Install dependencies (if not already installed) and start Vite:

```bash
npm install
npm run dev
```

Start the backend server in a second terminal:

```bash
cd backend
npm run dev
```

---

## 4. API Documentation

### Health
- `GET /api/health` — Returns service health, MongoDB connection status, and Gemini configuration status.

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a user (`fullName`, `email`, `phoneNumber`, `password`, `confirmPassword`, `preferredLanguage`). Returns JWT + user profile.
- `POST /api/auth/login` — Authenticate with `email` and `password`. Returns JWT + user profile.
- `GET /api/auth/me` *(Protected)* — Returns the authenticated user's profile.

### User Profile (`/api/users`)
- `GET /api/users/profile` *(Protected)* — Get profile.
- `PUT /api/users/profile` *(Protected)* — Update `fullName`, `phoneNumber`, or `preferredLanguage`.

### AI Chatbot (`/api/chat`)
- `POST /api/chat/message` *(Optional Auth)* — Sends `{ message, preferredLanguage, city, coordinates, history }` to Google Gemini with deterministic emergency safety triage (`112` contacts + automatic `Escalation` creation on `Emergency`). Returns `503` with an honest message (plus emergency safety guidance if urgent) when Gemini is unavailable.

### Assistance Requests (`/api/requests`)
- `POST /api/requests` *(Optional Auth — supports both registered and guest users)* — Validates input, assigns merged urgency (`Emergency`/`High`/`Medium`/`Low`), generates unique `requestId` + private `trackingToken`, saves initial `RequestHistory`, recommends matching organizations, and creates an `Escalation` if Emergency.
- `GET /api/requests/my-requests` *(Protected)* — Returns authenticated user's requests.
- `GET /api/requests/:requestId` *(Optional Auth / `?token=<trackingToken>`)* — Returns request status and category publicly; private contact info and full description require owner JWT, admin JWT, or the request's `trackingToken`.
- `GET /api/requests/:requestId/history` — Returns chronological `RequestHistory` entries.

### Support Directory (`/api/organizations`)
- `GET /api/organizations` — Query by `category`, `city`, `state`, `search`, `verifiedOnly`.
- `GET /api/organizations/search` — Relevance-scored recommendations by `category`, `city`, `state`, `lat`, `lng`.
- `GET /api/organizations/:id` — Single organization details.

### Human Escalations (`/api/escalations`)
- `POST /api/escalations` *(Optional Auth)* — Logs an escalation ticket for administrator review.
- `GET /api/escalations/my-escalations` *(Protected)* — Lists user's escalations.

### Admin Console (`/api/admin` — Requires `Authorization: Bearer <token>` with `role: 'admin'`)
- `GET /api/admin/dashboard` — Aggregate statistics.
- `GET /api/admin/requests` — List & filter requests by `category`, `urgency`, `status`, `search`.
- `PATCH /api/admin/requests/:id/status` — Update request status & append `RequestHistory`.
- `PATCH /api/admin/requests/:id/assign` — Assign an organization & log `RequestHistory`.
- `GET /api/admin/escalations` — List all escalations.
- `PATCH /api/admin/escalations/:id` — Update escalation status & admin notes.
- `POST /api/admin/organizations` — Create organization.
- `PUT /api/admin/organizations/:id` — Update organization.
- `DELETE /api/admin/organizations/:id` — Delete organization.
- `PATCH /api/admin/organizations/:id/verify` — Mark organization `Verified`, `Pending`, `Demo`, or `Rejected`.

---

## 5. Testing

Run the automated backend integration test suite (uses `mongodb-memory-server` and `supertest`):

```bash
cd backend
npm test
```

Verify the frontend production bundle:

```bash
npm run build
```
