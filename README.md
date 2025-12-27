# Express Server

- A production-ready RESTful API built with Node.js, Express and MongoDB.  

---

## Highlights

- Hybrid of Feature-Based Architecture and 3-Layer Architecture
- JWT-based stateless authentication
- Role-Based Access Control (Admin, User)
- Memoized/optimized authorization middleware (role checks cached)
- Environment-driven configuration with `dotenv`
- Centralized error handling with `AppError`
- Mongoose for data modeling

---

## Features

- User registration & login with hashed passwords (`bcrypt`)
- JWT tokens with configurable expiration
- RBAC middleware: `authenticate` + `authorize(...roles)`
- CRUD operations for Todo items
- Admin-only management for sensitive endpoints
- Optimized authorization caching for high-traffic routes

---

## Architecture & Project Layout

```
src/
├── configs/          # DB and environment configuration
├── constants/        # System-wide constants (roles, paths)
├── middlewares/      # Auth, authorization, global error handler
├── modules/          # Feature-based modules (auth, todo, user)
│   ├── [module]/
│   │   ├── controller.js
│   │   ├── service.js
│   │   ├── repository.js
│   │   ├── entity.js
│   │   └── routes.js
├── utils/            # Utilities (AppError)
└── app.js
└── server.js
```

---

## Authentication & Authorization Flow

1. Register
   - `POST /api/v1/auth/register` — hashes password (`bcrypt`) and stores user.

2. Login
   - `POST /api/v1/auth/login` — validates credentials and returns a JWT.

3. Protecting routes
   - `authenticate` middleware checks `Authorization: Bearer <token>`.
   - `authorize(...roles)` ensures the current user role (from JWT) is allowed.

Memoized authorization:
- Role-checking functions are cached (Map) to reduce repeated computation on hot routes.

---

## Endpoints

### Auth

| Method | Endpoint | Access |
|------|----------|--------|
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |

### Users

| Method | Endpoint | Access |
|------|----------|--------|
| GET | `/api/v1/users` | Admin |
| GET | `/api/v1/users/:id` | Admin |
| POST | `/api/v1/users` | Admin |
| PATCH | `/api/v1/users/:id` | Admin |
| DELETE | `/api/v1/users` | Admin |
| DELETE | `/api/v1/users/:id` | Admin |

### Todos

| Method | Endpoint | Access |
|------|----------|--------|
| GET | `/api/v1/todos` | Admin, User |
| GET | `/api/v1/todos/:id` | Admin, User |
| POST | `/api/v1/todos` | Admin |
| PATCH | `/api/v1/todos/:id` | Admin |
| DELETE | `/api/v1/todos` | Admin |
| DELETE | `/api/v1/todos/:id` | Admin |

---

## - Quick Start

1. Install deps
```bash
npm install
```

2. Create `.env`
```
# Server Configs
PORT=3000
HOST_NAME=localhost
API_BASE_URI=/api/v1

# DB Configs
MONGO_URI=mongodb://localhost:27017/
JWT_SECRET=65ef6c30dec86330b1c04fae42161ce8
JWT_EXPIRATION=1d
```

3. Start server
```bash
npm start
```

---
