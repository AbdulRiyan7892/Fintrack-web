# FinTrack Cloud Deployment Guide (Render + Vercel)

This client-server app lives under `Expense_Tracker/`:
- **Backend**: Spring Boot (Java 25) → Deploy on **Render** (Docker + PostgreSQL)
- **Frontend**: React 19 + Vite + Tailwind v4 → Deploy on **Vercel**

---

## 1. Deploy Backend on Render

1. Push this repository to GitHub.
2. In the [Render Dashboard](https://dashboard.render.com/), click **New + → Blueprint** and select the repo (or manually create a **PostgreSQL** database and a **Web Service** using **Docker**).
   - **Root Directory**: `Expense_Tracker`
   - **Dockerfile Path**: `./Dockerfile`
   - **Health Check Path**: `/api/health`
3. Environment variables to configure on Render:
   | Variable | Value |
   | --- | --- |
   | `SPRING_PROFILES_ACTIVE` | `prod` |
   | `DATABASE_URL` | Render PostgreSQL Internal Database URL (`docker-entrypoint.sh` converts it to `jdbc:postgresql://...` automatically) |
   | `JWT_SECRET` | Strong Base64-encoded 256-bit+ secret (Render Blueprint can auto-generate, or run `openssl rand -base64 48`) |
   | `JWT_EXPIRATION` | `86400000` (24 hours in ms) |
   | `CORS_ALLOWED_ORIGINS` | `https://your-app.vercel.app,https://*.vercel.app,http://localhost:5173` |
   | `MAIL_HOST` | `smtp.gmail.com` (optional) |
   | `MAIL_PORT` | `587` (optional) |
   | `MAIL_USERNAME` | Your sender email (optional) |
   | `MAIL_PASSWORD` | Your SMTP App Password (optional) |
4. Note your deployed backend URL, e.g.:
   `https://fintrack-backend.onrender.com`
5. Verify health check:
   `https://fintrack-backend.onrender.com/api/health` → `{ "status": "ok", ... }`

---

## 2. Deploy Frontend on Vercel

1. In the [Vercel Dashboard](https://vercel.com/new), import the same GitHub repository.
2. Configure the project:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `Expense_Tracker/fintrack-frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add Environment Variable:
   - `VITE_API_URL` = `https://fintrack-backend.onrender.com/api`
4. Deploy! (`vercel.json` is already included to handle client-side SPA routing.)
5. After Vercel assigns your production URL (e.g. `https://fintrack.vercel.app`), update `CORS_ALLOWED_ORIGINS` on Render to include it.

---

## 3. Local Development

### Backend (MySQL)
Set environment variables (or pass `-D`):
```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/fintrack"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your-local-password"
.\mvnw spring-boot:run
```

### Frontend
```powershell
cd fintrack-frontend
Copy-Item .env.example .env
npm install
npm run dev
```

---

## Security Reminder

The previous `application.properties` had a hardcoded Gmail app password and database password committed to source control. Both have been removed and replaced with environment variables. Please **rotate/revoke** those credentials before pushing publicly.
