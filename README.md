# 🏙️ ResidenceHub — Residential Apartment Rental Portal

A full-stack residential apartment rental portal built with **Angular 20**, **Flask**, **PostgreSQL**, and **Docker**. Includes a public-facing resident app and a complete admin management portal.

---

## 📐 Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────┐
│  Angular 20 SPA │────▶│  Flask REST API  │────▶│  PostgreSQL  │
│  (Nginx :4200)  │     │  (Gunicorn :5000)│     │  (:5432)     │
└─────────────────┘     └──────────────────┘     └──────────────┘
         All orchestrated via docker-compose
```

---

## 🧱 Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | Angular 20, Tailwind CSS, TypeScript |
| Backend     | Python Flask 3.0, Flask-JWT-Extended |
| Database    | PostgreSQL 15                     |
| Auth        | JWT (JSON Web Tokens)             |
| Containers  | Docker + Docker Compose           |
| Web Server  | Nginx (reverse proxy + SPA host)  |

---

## 📁 Project Structure

```
rental-portal/
├── docker-compose.yml
├── README.md
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── angular.json
│   ├── package.json
│   └── src/
│       ├── app/
│       │   ├── components/
│       │   │   ├── auth/         # Login, Register
│       │   │   ├── user/         # Home, Flats, Flat Detail, Dashboard, Bookings
│       │   │   ├── admin/        # Dashboard, Towers, Units, Bookings, Tenants, Payments
│       │   │   └── shared/       # Navbar, Admin Sidebar
│       │   ├── services/         # Auth, API services
│       │   ├── guards/           # authGuard, adminGuard, guestGuard
│       │   ├── interceptors/     # JWT HTTP interceptor
│       │   └── models/           # TypeScript interfaces
│       └── environments/
└── backend/
    ├── Dockerfile
    ├── requirements.txt
    ├── init.sql              # Schema + seed data
    ├── run.py
    ├── app.py                # Flask app factory
    ├── models/               # SQLAlchemy models
    └── routes/               # auth, units, towers, bookings, amenities, admin
```

---

## 🚀 Quick Start

### Prerequisites
- Docker Desktop (or Docker + Docker Compose)

### 1. Clone the repository
```bash
git clone <repository-url>
cd rental-portal
```

### 2. Start all services
```bash
docker-compose up --build
```

Wait for the database to initialize (~30 seconds on first run).

### 3. Access the app

| Service      | URL                          |
|--------------|------------------------------|
| Frontend     | http://localhost:4200        |
| Backend API  | http://localhost:5000/api    |
| Health Check | http://localhost:5000/api/health |

---

## 🔑 Demo Credentials

### Admin Account
| Field    | Value                        |
|----------|------------------------------|
| Email    | `admin@rentalportal.com`     |
| Password | `Admin@123`                  |
| Role     | Full admin access            |

### Resident Accounts
| Email               | Password   |
|---------------------|------------|
| `john.doe@email.com`   | `User@123` |
| `jane.smith@email.com` | `User@123` |

---

## 📱 Application Modules

### Public / Resident Portal

| Feature            | Description                                               |
|--------------------|-----------------------------------------------------------|
| **Home Page**      | Hero section, stats, amenities showcase, CTA              |
| **Browse Flats**   | Filter by tower, status, bedrooms, rent range, furnished  |
| **Flat Detail**    | Unit info, tower amenities, booking form                  |
| **User Dashboard** | Booking stats and recent activity                         |
| **My Bookings**    | Track all booking requests with status, cancel pending    |
| **Register/Login** | JWT auth with role-based redirect                         |

### Admin Portal

| Feature              | Description                                             |
|----------------------|---------------------------------------------------------|
| **Dashboard**        | KPIs, occupancy breakdown, revenue summary, recent bookings |
| **Towers**           | CRUD towers with amenity display                        |
| **Units**            | CRUD units, filter by tower/status                      |
| **Booking Requests** | Approve/decline with notes; auto-creates lease + payment |
| **Tenants**          | View all residents, activate/deactivate accounts        |
| **Payments**         | Mock payment records with transaction IDs               |

---

## 🛢️ Database Schema

```
users          → id, email, password_hash, first_name, last_name, phone, role, is_active
towers         → id, name, address, floors, description, image_url
units          → id, tower_id, unit_number, floor, bedrooms, bathrooms, area_sqft, monthly_rent, status, furnished
amenities      → id, name, description, icon, tower_id, is_active
bookings       → id, unit_id, user_id, start_date, end_date, status, monthly_rent, message, admin_notes
leases         → id, booking_id, unit_id, tenant_id, start_date, end_date, monthly_rent, security_deposit, status
payments       → id, lease_id, tenant_id, amount, payment_date, payment_type, status, transaction_id
```

---

## 🔗 API Reference

### Auth
| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| POST   | `/api/auth/register` | Register user   |
| POST   | `/api/auth/login`    | Login + get JWT |
| GET    | `/api/auth/me`       | Get current user |
| PUT    | `/api/auth/profile`  | Update profile  |

### Public
| Method | Endpoint           | Description                |
|--------|--------------------|----------------------------|
| GET    | `/api/towers/`     | List all towers            |
| GET    | `/api/towers/:id`  | Tower with units           |
| GET    | `/api/units/`      | List units (with filters)  |
| GET    | `/api/units/:id`   | Unit detail                |
| GET    | `/api/amenities/`  | List amenities             |

### Resident (JWT required)
| Method | Endpoint                    | Description             |
|--------|-----------------------------|-------------------------|
| GET    | `/api/bookings/`            | My bookings             |
| POST   | `/api/bookings/`            | Create booking request  |
| PUT    | `/api/bookings/:id/cancel`  | Cancel pending booking  |

### Admin (JWT + admin role required)
| Method | Endpoint                              | Description             |
|--------|---------------------------------------|-------------------------|
| GET    | `/api/admin/dashboard`               | Stats + recent bookings |
| PUT    | `/api/admin/bookings/:id/approve`    | Approve booking         |
| PUT    | `/api/admin/bookings/:id/decline`    | Decline booking         |
| GET    | `/api/admin/tenants`                 | All tenants             |
| GET    | `/api/admin/payments`                | Payment records         |
| GET    | `/api/admin/leases`                  | Active leases           |

---

## 🛠️ Local Development (without Docker)

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set environment variables
export DATABASE_URL=postgresql://rental_user:Dakshu@2005@localhost:5432/rental_portal
export JWT_SECRET_KEY=my-app-is-beautifull-and-cute

python run.py
```

### Frontend
```bash
cd frontend
npm install
# Update src/environments/environment.ts with correct API URL
npm start
# Visit http://localhost:4200
```

---

## 🔧 Environment Variables

### Backend
| Variable           | Default                                              |
|--------------------|------------------------------------------------------|
| `DATABASE_URL`     | `postgresql://rental_user:Dakshu@2005@db:5432/rental_portal` |
| `JWT_SECRET_KEY`   | `my-app-is-beautifull-and-cute` |
| `FLASK_ENV`        | `development`                                        |

---

## 🔒 Security Notes

- JWT tokens expire after 24 hours
- Passwords hashed with PBKDF2-SHA256 (Werkzeug)
- All admin endpoints require `role=admin` validation
- CORS configured for development; restrict origins in production
- Change `JWT_SECRET_KEY` before deploying to production

---

## 🎨 Design System

- **Typography**: Playfair Display (headings) + DM Sans (body)
- **Color Palette**: Deep Navy `#0f1c2e` + Gold Accent `#c8a96e`
- **Framework**: Tailwind CSS via CDN
- **Icons**: Google Material Icons

---

## 📊 Seeded Data

The database initializes with:
- **3 Towers**: Skyline Tower A, Garden View Tower B, Marina Tower C
- **14 Units**: Mix of 1–4 bedroom apartments at various price points
- **12 Amenities**: Pool, gym, parking, rooftop terrace, marina access, etc.
- **3 Users**: 1 admin + 2 resident accounts

---

## 🐛 Troubleshooting

**Database not connecting?**
```bash
docker-compose logs db
# Wait for "database system is ready to accept connections"
docker-compose restart backend
```

**Frontend not loading?**
```bash
docker-compose logs frontend
# Check nginx config and Angular build output
```

**Reset everything:**
```bash
docker-compose down -v
docker-compose up --build
```
