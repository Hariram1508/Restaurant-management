# 🍽️ Smart Restaurant Backend

Node.js Express API for restaurant management system.

## 📦 Installation

```bash
npm install
```

## 🚀 Start Server

```bash
npm run server
```

Server runs on `http://localhost:5000`

## 📚 API Endpoints

### Health Check

```
GET /health
```

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Menu

```
GET /api/menu
POST /api/menu
DELETE /api/menu/:id
```

## 🔧 Configuration

Create `.env` file:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/restaurant
JWT_SECRET=smartrestaurantsecret
```

## 💾 Database

- **With MongoDB:** Full persistent storage
- **Without MongoDB:** Mock data fallback (works offline!)

## 📋 Features

- ✅ User registration & login
- ✅ JWT authentication
- ✅ Menu management
- ✅ Offline-first design
- ✅ Error handling
- ✅ CORS support
