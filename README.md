# 🍽️ Spice Craft — Smart Restaurant Management System

A complete full-stack **MERN** restaurant management web application featuring menu browsing with search & filters, online ordering with cart & live status tracking, table reservations, JWT authentication with role-based access control, and an **Admin Dashboard**.

> Works seamlessly with **MongoDB / MongoDB Atlas** *or* in **Offline Mock Mode** (zero DB setup needed to try it out!).

---

## ✨ Features

### Customer Experience
- **Home Page** — Hero showcase, restaurant stats, live featured dishes, testimonials, and quick CTAs.
- **Menu (`/menu`)** — Real-time search, category filter pills, Veg/Non-Veg filter toggle, ratings, prep time, availability badges, inline quantity steppers, and floating cart bar.
- **Reservations (`/booking`)** — Interactive table booking with past-date protection, time slot picker, occasion selector, instant booking code confirmation, and saved booking history with cancel support.
- **Orders & Checkout (`/orders`)** — Shopping cart synced globally across pages, Order Type (`Delivery` / `Takeaway` / `Dine-In`), Payment Method (`Cash` / `UPI` / `Card`), automatic 5% GST calculation, and live Order Tracking progress bar.
- **Authentication (`/login`)** — Register/Login with JWT & bcrypt password hashing, plus one-click Demo Customer & Demo Admin buttons.
- **Toast Notifications** — Clean floating alerts across the app (no native browser popups).

### Admin Dashboard (`/admin`)
- Protected by JWT + `admin` role verification.
- **KPI Overview** — Total Revenue, Active Orders, Total Reservations, and Menu Count.
- **Orders Manager** — View all customer orders and update status live (`Pending` → `Confirmed` → `Preparing` → `Ready` → `Delivered` / `Cancelled`).
- **Reservations Manager** — View all table bookings and update status (`Confirmed` / `Seated` / `Completed` / `Cancelled`).
- **Menu Manager** — Add new dishes, edit existing dishes, toggle Available / Sold Out, and delete items.

---

## 🚀 Quick Start

### 1. Start the Backend
```bash
cd backend
npm install
npm run server
```
Runs at `http://localhost:5000` (health check: `http://localhost:5000/health`).

### 2. Start the Frontend
```bash
cd frontend
npm install
npm start
```
Opens at `http://localhost:3000`.

### Demo Credentials (Offline Mode)
- **Customer:** `hari@gmail.com` / `123456`
- **Admin:** `admin@restaurant.com` / `admin123`

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api`

| Module | Method | Endpoint | Access |
|---|---|---|---|
| Auth | `POST` | `/auth/register` | Public |
| Auth | `POST` | `/auth/login` | Public |
| Auth | `GET` | `/auth/me` | Authenticated |
| Menu | `GET` | `/menu` | Public (`?search=&category=&isVeg=`) |
| Menu | `POST` | `/menu` (alias `/menu/add`) | Admin |
| Menu | `PUT` | `/menu/:id` | Admin |
| Menu | `DELETE` | `/menu/:id` | Admin |
| Orders | `POST` | `/orders` | Authenticated |
| Orders | `GET` | `/orders/my` | Authenticated |
| Orders | `GET` | `/orders` | Admin |
| Orders | `PUT` | `/orders/:id/status` | Admin |
| Bookings | `POST` | `/bookings` | Public / Authenticated |
| Bookings | `GET` | `/bookings/my` | Authenticated |
| Bookings | `GET` | `/bookings` | Admin |
| Bookings | `PUT` | `/bookings/:id/status` | Admin |
| Bookings | `DELETE` | `/bookings/:id` | Owner or Admin |

---

## 🛠️ Tech Stack
- **Frontend:** React 19, React Router 7, Axios (with JWT interceptor), Context API, Custom CSS Design System
- **Backend:** Node.js, Express 5, Mongoose 9, JWT, Bcryptjs, CORS
- **Database:** MongoDB Atlas / Local MongoDB (with automatic offline mock fallback)
