# Employee Management System - Full Stack

A complete employee management system with task assignment and tracking capabilities, built with React frontend and Node.js/Express/MongoDB backend.

## ✨ Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-based Access**: Admin and Employee roles with different permissions
- **Task Management**: Create, assign, accept, complete, and fail tasks
- **Real-time Updates**: Task status and counts update in real-time
- **Secure API**: Protected routes with JWT middleware and input validation
- **Cloud Database**: MongoDB Atlas - no local database installation needed!

## 🚀 Tech Stack

### Frontend
- React 19
- Vite
- TailwindCSS
- Axios

### Backend
- Node.js
- Express.js
- **MongoDB Atlas (Cloud Database)**
- Mongoose ODM
- JWT (JSON Web Tokens)
- bcrypt
- express-validator

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB Atlas Account** (FREE - no local installation!)

**Don't have MongoDB Atlas?** No problem! It's free and takes 5 minutes to set up. See [MONGODB_ATLAS_SETUP.md](MONGODB_ATLAS_SETUP.md)

## 🎯 Quick Start

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Set Up MongoDB Atlas

Follow the detailed guide: [MONGODB_ATLAS_SETUP.md](MONGODB_ATLAS_SETUP.md)

**Quick version:**
1. Create free account at https://mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Create database user
4. Whitelist IP (or allow all: 0.0.0.0/0)
5. Get connection string
6. Update `server/.env` with your connection string

### 3. Seed Database
```bash
npm run seed
```

### 4. Run Application
```bash
npm run dev
```

**Access at:**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 🔐 Default Login Credentials

**Admin:**
- Email: `admin@me.com`
- Password: `123`

**Employee:**
- Email: `e@e.com`
- Password: `123`

Additional employees: employee2@example.com, employee3@example.com, employee4@example.com, employee5@example.com (all use password `123`)

## 📡 API Endpoints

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

## 📁 Project Structure

```
Employee Management System - 2/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── context/    # Context providers
│   │   └── utils/      # API utilities (axios, auth)
│   └── .env
├── server/             # Express backend
│   ├── config/        # MongoDB connection
│   ├── controllers/   # Business logic
│   ├── middleware/    # Auth, validation, errors
│   ├── models/        # Mongoose schemas
│   ├── routes/        # API endpoints
│   ├── seeds/         # Database seeding
│   └── server.js
├── MONGODB_ATLAS_SETUP.md  # MongoDB setup guide
├── QUICK_START.md          # Quick start guide
└── package.json            # Root scripts
```

## ✅ What Was Changed (PostgreSQL → MongoDB)

### Removed:
- ❌ PostgreSQL (`pg` package)
- ❌ SQL migration files
- ❌ Complex SQL queries
- ❌ Local database installation requirement

### Added:
- ✅ MongoDB Atlas (cloud database)
- ✅ Mongoose ODM
- ✅ Embedded task schema in User model
- ✅ Simpler queries with Mongoose
- ✅ Virtual fields for task counts
- ✅ Pre-save password hashing hook

### Benefits:
- 🚀 No local database installation
- ☁️ Cloud-based, accessible anywhere
- 💰 Free tier (512MB storage)
- 🔄 Automatic backups
- 📊 Easy data visualization in MongoDB Atlas
- 🛠️ Simpler setup (just connection string)

## 🐛 Troubleshooting

### MongoDB Connection Issues

**Error: "MongooseServerSelectionError"**
- Go to MongoDB Atlas → Network Access
- Add your IP or allow all (0.0.0.0/0)
- Wait 2 minutes for changes to apply

**Error: "Authentication failed"**
- Check username and password in `MONGODB_URI`
- Special characters in password? Encode them:
  - `@` → `%40`
  - `#` → `%23`
  - Example: `P@ss#123` → `P%40ss%23123`

### Port Already in Use
- Change `PORT` in `server/.env`
- Update `VITE_API_URL` in `client/.env` to match

### Module Not Found
```bash
npm run install-all
```

## 🔒 Security Features

- ✅ Passwords hashed with bcrypt (10 salt rounds)
- ✅ JWT tokens with 24-hour expiration
- ✅ Protected API routes
- ✅ Input validation with express-validator
- ✅ Rate limiting on login (5 attempts per 15 min)
- ✅ CORS configured for frontend only
- ✅ MongoDB connection over TLS/SSL

## 📚 Documentation

- **[MONGODB_ATLAS_SETUP.md](MONGODB_ATLAS_SETUP.md)** - Detailed MongoDB Atlas setup with screenshots
- **[QUICK_START.md](QUICK_START.md)** - Get running in 4 steps
- **[README_SETUP.md](README_SETUP.md)** - Complete API documentation

## 🎓 Learning Resources

- [MongoDB Atlas Docs](https://www.mongodb.com/docs/atlas/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [JWT Best Practices](https://jwt.io/introduction)
- [React Documentation](https://react.dev/)

## 📊 MongoDB Atlas Free Tier

Your free tier includes:
- **Storage**: 512 MB
- **RAM**: Shared
- **Connections**: 500 concurrent
- **Bandwidth**: Reasonable usage
- **Backups**: Automatic

**More than enough for development and learning!**

## 🚀 Production Deployment

When deploying to production:
1. Use production MongoDB Atlas cluster
2. Set strong JWT_SECRET (32+ characters)
3. Whitelist only production server IP in MongoDB Atlas
4. Enable HTTPS
5. Set `NODE_ENV=production`
6. Build frontend: `cd client && npm run build`
7. Use environment variables (never commit .env)

## 📝 License

ISC

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 💬 Support

- MongoDB Issues: See [MONGODB_ATLAS_SETUP.md](MONGODB_ATLAS_SETUP.md)
- Application Issues: Create an issue in the repository
- Questions: Open a discussion

---

**Made with ❤️ using MongoDB Atlas Cloud Database**

**No local database installation required! 🎉**
