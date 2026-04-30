# 🍽️ Smart Restaurant Management System

A full-stack restaurant management application with table booking, menu browsing, and food ordering features.

## 📋 Project Structure

```
restaurant-management/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection config
│   ├── controllers/
│   │   ├── authController.js     # Auth logic (login/register)
│   │   └── menuController.js     # Menu operations
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Menu.js               # Menu item schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── menuRoutes.js         # Menu endpoints
│   ├── services/
│   │   └── mockData.js           # Fallback mock data
│   ├── .env                      # Environment variables
│   ├── server.js                 # Express server entry point
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js         # Navigation component
    │   ├── pages/
    │   │   ├── Home.js           # Landing page
    │   │   ├── Menu.js           # Menu listing
    │   │   ├── Login.js          # Auth forms
    │   │   ├── Booking.js        # Table booking
    │   │   └── Orders.js         # Cart & orders
    │   ├── Services/
    │   │   └── api.js            # API client
    │   ├── App.js                # Main app component
    │   ├── App.css               # Responsive styles
    │   └── index.js              # React entry point
    └── package.json
```

---

## 🚀 Quick Start

### Backend Setup

1. **Navigate to backend folder:**

```bash
cd backend
npm install
```

2. **Configure environment (.env):**

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/restaurant
JWT_SECRET=smartrestaurantsecret
```

3. **Start the server:**

```bash
npm run server
```

✅ Server will run on `http://localhost:5000` (with or without database!)

### Frontend Setup

1. **Navigate to frontend folder:**

```bash
cd frontend
npm install
```

2. **Start the development server:**

```bash
npm start
```

✅ Frontend will open on `http://localhost:3000`

---

## 📚 API Documentation

### Base URL: `http://localhost:5000/api`

### Authentication Endpoints

#### Register User

```
POST /auth/register
Content-Type: application/json

{
  "name": "Your Name",
  "email": "your@email.com",
  "password": "password123"
}
```

#### Login User

```
POST /auth/login
Content-Type: application/json

{
  "email": "your@email.com",
  "password": "password123"
}
```

**Demo Credentials (Offline Mode):**

- Email: `hari@gmail.com` | Password: `123456`
- Email: `admin@restaurant.com` | Password: `admin123`

---

### Menu Endpoints

#### Get All Menu Items

```
GET /menu
```

#### Add Menu Item (requires database)

```
POST /menu
Content-Type: application/json

{
  "foodName": "Biryani",
  "price": 300,
  "category": "Rice",
  "image": "url_to_image"
}
```

#### Delete Menu Item (requires database)

```
DELETE /menu/:id
```

---

## 🎯 Features

### Frontend Features

✅ **Home Page** - Landing page with feature showcase  
✅ **Menu Page** - Browse food items with add to cart  
✅ **Login/Register** - User authentication  
✅ **Table Booking** - Book restaurant tables  
✅ **Shopping Cart** - Add/remove items, place orders  
✅ **Order History** - View past orders  
✅ **Responsive Design** - Mobile, tablet, and desktop optimized  
✅ **LocalStorage** - Save cart and user data

### Backend Features

✅ **User Authentication** - JWT-based auth  
✅ **Password Hashing** - bcrypt encryption  
✅ **Menu Management** - CRUD operations  
✅ **Mock Data Fallback** - Works without MongoDB  
✅ **Error Handling** - Comprehensive error responses  
✅ **CORS Enabled** - Frontend-backend communication

---

## 💾 Database Setup (Optional)

### Option 1: Local MongoDB

1. **Install MongoDB:**
   - Windows: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Mac: `brew install mongodb-community`
   - Linux: `sudo apt-get install mongodb`

2. **Start MongoDB:**

   ```bash
   # Windows
   mongod

   # Mac/Linux
   brew services start mongodb-community
   ```

3. **Update .env:**

   ```
   MONGO_URI=mongodb://127.0.0.1:27017/restaurant
   ```

4. **Restart backend server**

### Option 2: MongoDB Atlas (Cloud)

1. **Create account:** [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. **Create cluster and get connection string**
3. **Update .env:**
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/restaurant
   ```
4. **Whitelist your IP** in MongoDB Atlas Security settings
5. **Restart backend server**

---

## 🧪 Testing with Postman

### Register User

```
Method: POST
URL: http://localhost:5000/api/auth/register
Body (JSON):
{
  "name": "Test User",
  "email": "test@test.com",
  "password": "test123"
}
```

### Login

```
Method: POST
URL: http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "hari@gmail.com",
  "password": "123456"
}
```

### Get Menu

```
Method: GET
URL: http://localhost:5000/api/menu
```

### Add Menu Item

```
Method: POST
URL: http://localhost:5000/api/menu
Body (JSON):
{
  "foodName": "Chicken Tikka",
  "price": 280,
  "category": "Appetizer",
  "image": "https://example.com/image.jpg"
}
```

---

## 📱 Frontend Pages

### Home (`/`)

- Landing page with features
- Call-to-action buttons
- Restaurant information

### Menu (`/menu`)

- Browse all food items
- Add items to cart
- Search and filter (mock data loaded)

### Login (`/login`)

- Register new user
- Login with credentials
- Toggle between forms

### Booking (`/booking`)

- Book table form
- View booking history
- Booking confirmation

### Orders (`/orders`)

- Shopping cart
- Order history
- Place order
- Update quantities

---

## 🛠️ Tech Stack

**Frontend:**

- React 19
- React Router 7
- Axios for API calls
- CSS3 with responsive design

**Backend:**

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Bcrypt for password hashing

---

## 🔐 Authentication Flow

1. **Register** → Hash password → Save user → Success message
2. **Login** → Find user → Compare password → Generate JWT → Return token
3. **Protected Routes** → Validate JWT → Access resources

---

## 📊 Error Handling

The application handles:

- ✅ Missing fields validation
- ✅ Database connection failures
- ✅ Invalid credentials
- ✅ Duplicate user registration
- ✅ Missing menu items

---

## 🌐 Offline Mode

If MongoDB is not available:

- ✅ Backend runs with mock data
- ✅ Demo login works (see credentials above)
- ✅ Menu items are pre-loaded
- ✅ All features work except persistent storage

---

## 📝 Environment Variables

```bash
# Backend .env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/restaurant
JWT_SECRET=smartrestaurantsecret

# Optional
NODE_ENV=development
```

---

## 🐛 Troubleshooting

### Backend won't start

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run server
```

### MongoDB connection error

```
✓ Use offline mode (works without MongoDB)
✓ OR install local MongoDB
✓ OR configure MongoDB Atlas
```

### Frontend can't reach backend

```
✓ Check backend is running on port 5000
✓ Check CORS is enabled
✓ Check API URL in Services/api.js
```

### Port already in use

```bash
# Change PORT in .env or find process using port
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

---

## 📈 Future Enhancements

- [ ] Payment integration (Stripe/Razorpay)
- [ ] Real-time notifications
- [ ] Admin dashboard
- [ ] User reviews and ratings
- [ ] Advanced search and filters
- [ ] Order tracking
- [ ] Multiple restaurant support
- [ ] Push notifications

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Support

For issues or questions:

1. Check the troubleshooting section
2. Review API documentation
3. Check console logs (Ctrl+Shift+J in browser)

---

**Happy coding! 🚀**
