# 🏙️ ResidenceHub — Residential Apartment Rental Portal

A full-stack residential apartment rental portal built with **Angular 20**, **Flask**, **PostgreSQL**, and **Docker**. Includes a public-facing resident app and a complete admin management portal.

---

## 🚀 Quick Start (Docker)

The fastest way to run the project is using Docker:

```bash
docker-compose up --build
```

Access the app at `http://localhost:4200`.

---

## 🛠️ Local Development (Manual)

If you don't have Docker, follow these steps:

### 1. Database Setup
Ensure PostgreSQL is running on `localhost:5432`.
Run the initialization script:
```bash
python backend/scripts/setup_db.py
```

### 2. Automatic Setup
Run our helper script to install dependencies (Windows):
```powershell
./setup_local.ps1
```

### 3. Run Services
**Backend:**
```bash
cd backend
# Set environment variables (or let app use defaults)
.\venv\Scripts\python run.py
```

**Frontend:**
```bash
cd frontend
npm start
```

---

## 🔧 Environment Variables
The application uses the following defaults:
- `DATABASE_URL`: `postgresql://rental_user:Dakshu%402005@localhost:5432/rental_portal`
- `JWT_SECRET_KEY`: `my-app-is-beautifull-and-cute`

> [!IMPORTANT]
> Note the `%40` in the database URL. This is the URL-encoded version of `@`, which is required because the password contains an `@` symbol.

---

## 📁 Project Structure
- `frontend/`: Angular SPA (Port 4200)
- `backend/`: Flask REST API (Port 5000)
- `backend/scripts/`: Database initialization and seeding scripts
- `docker-compose.yml`: Full container orchestration

---

## 🔑 Demo Credentials
- **Admin:** `admin@rentalportal.com` / `Admin@123`
- **Resident:** `john.doe@email.com` / `User@123`
