# Employee Management System - Full Stack Setup Guide

A complete employee management system with task assignment and tracking capabilities, built with React frontend and Node.js/Express/PostgreSQL backend.

## Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-based Access**: Admin and Employee roles with different permissions
- **Task Management**: Create, assign, accept, complete, and fail tasks
- **Real-time Updates**: Task status and counts update in real-time
- **Secure API**: Protected routes with JWT middleware and input validation
- **Database Persistence**: All data stored in PostgreSQL database

## Tech Stack

### Frontend
- React 19
- Vite
- TailwindCSS
- Axios

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT (JSON Web Tokens)
- bcrypt
- express-validator

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

### 1. Clone and Install Dependencies

```bash
# Install all dependencies (root, client, and server)
npm run install-all
```

### 2. Database Setup

#### Create PostgreSQL Database

```bash
# Option 1: Using createdb command
createdb employee_management

# Option 2: Using psql
psql -U postgres
CREATE DATABASE employee_management;
\q
```

#### Run Migrations

```bash
# Option 1: Using psql
psql -d employee_management -f server/migrations/001_initial_schema.sql

# Option 2: Using pgAdmin
# - Open pgAdmin
# - Connect to your PostgreSQL server
# - Right-click on "Databases" → Create → Database
# - Name it: employee_management
# - Open Query Tool and run the contents of server/migrations/001_initial_schema.sql
```

### 3. Environment Configuration

#### Server Environment (.env)

Update `server/.env` with your PostgreSQL credentials:

```env
JWT_SECRET=2f8a9e6d4c1b7a3f5e8d2c9b4a7e1f3d8c5b9e2a6f4d1c7b8e5a2f9d6c3b1e7a
JWT_EXPIRE=24h
DB_HOST=localhost
DB_PORT=5432
DB_NAME=employee_management
DB_USER=postgres
DB_PASSWORD=your_postgres_password
PORT=5000
FRONTEND_URL=http://localhost:5173
```

**Important**: Replace `DB_PASSWORD` with your actual PostgreSQL password.

#### Client Environment (.env)

The client `.env` is already configured:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Seed Database with Initial Data

```bash
npm run seed
```

This will create:
- 1 Admin user
- 5 Employees
- Multiple tasks for each employee

## Running the Application

### Development Mode (Recommended)

Start both frontend and backend simultaneously:

```bash
npm run dev
```

This will start:
- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:5173

### Individual Services

```bash
# Start only backend
npm run server

# Start only frontend
npm run client
```

## Default Login Credentials

### Admin Account
- **Email**: admin@me.com
- **Password**: 123

### Employee Account
- **Email**: e@e.com
- **Password**: 123

Additional employees:
- employee2@example.com / 123
- employee3@example.com / 123
- employee4@example.com / 123
- employee5@example.com / 123

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Employees
- `GET /api/employees` - Get all employees (Admin only)
- `GET /api/employees/:id` - Get single employee

### Tasks
- `POST /api/tasks` - Create task (Admin only)
- `PUT /api/tasks/:taskId/accept` - Accept task (Employee)
- `PUT /api/tasks/:taskId/complete` - Complete task (Employee)
- `PUT /api/tasks/:taskId/fail` - Fail task (Employee)

## Project Structure

```
Employee Management System - 2/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # Context providers
│   │   ├── utils/          # API and auth utilities
│   │   └── App.jsx
│   ├── package.json
│   └── .env
├── server/                 # Express backend
│   ├── config/            # Database configuration
│   ├── controllers/       # Business logic
│   ├── middleware/        # Authentication & validation
│   ├── migrations/        # Database migrations
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── seeds/            # Seed data
│   ├── utils/            # Utilities (JWT, etc.)
│   ├── server.js         # Entry point
│   ├── package.json
│   └── .env
├── package.json          # Root package (concurrently)
└── README_SETUP.md
```

## Troubleshooting

### Database Connection Issues

1. **Error: "database employee_management does not exist"**
   - Create the database: `createdb employee_management`

2. **Error: "password authentication failed"**
   - Update `DB_PASSWORD` in `server/.env` with correct password
   - Verify PostgreSQL user exists: `psql -U postgres -l`

3. **Error: "psql: command not found"**
   - Add PostgreSQL bin directory to your PATH
   - Or use full path: `C:\Program Files\PostgreSQL\16\bin\psql.exe`

### Port Already in Use

If port 5000 or 5173 is already in use:
- Change `PORT` in `server/.env` for backend
- Update `VITE_API_URL` in `client/.env` accordingly

### Token/Authentication Issues

- Clear browser localStorage and try logging in again
- Check JWT_SECRET is set correctly in server/.env
- Verify token expiration time (default: 24h)

## Security Notes

- All passwords are hashed with bcrypt (10 salt rounds)
- JWT tokens expire after 24 hours
- Protected routes require valid JWT token
- CORS is configured to allow only the frontend URL
- Rate limiting applied to login endpoint (5 attempts per 15 minutes)

## License

ISC
