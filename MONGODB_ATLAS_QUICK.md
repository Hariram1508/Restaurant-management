# ✅ MongoDB Atlas Configuration Checklist

## 🚀 Quick Setup (10 minutes)

### Step 1: Create MongoDB Atlas Account (If you don't have one)

- [ ] Go to https://www.mongodb.com/cloud/atlas
- [ ] Click **"Try Free"**
- [ ] Sign up with email
- [ ] Create organization and project

### Step 2: Deploy Cluster

- [ ] Click **"Create Deployment"**
- [ ] Select **M0 (Free)** tier
- [ ] Choose Cloud Provider: **AWS**
- [ ] Choose Region (closest to you)
- [ ] Click **"Create Deployment"**
- [ ] ⏳ Wait 3-5 minutes for cluster to create

### Step 3: Create Database User

- [ ] Go to **"Security"** → **"Database Access"**
- [ ] Click **"Add New Database User"**
- [ ] Username: `restaurant_user`
- [ ] Password: **Click "Autogenerate Secure Password"** (save it!)
- [ ] Role: **"Editor"**
- [ ] Click **"Add User"**
  
### Step 4: Whitelist Your IP

- [ ] Go to **"Network Access"** tab
- [ ] Click **"Add IP Address"**
- [ ] For testing: Click **"Add Current IP Address"**
- [ ] Or for development: Add `0.0.0.0/0` (Allow anywhere)
- [ ] Click **"Confirm"**

### Step 5: Get Connection String

- [ ] Click **"Databases"** tab
- [ ] Click **"Connect"** on your cluster
- [ ] Select **"Drivers"**
- [ ] Choose **Node.js** driver
- [ ] Copy the connection string
- [ ] **Save it securely**

### Step 6: Update .env File

1. Open `backend/.env`
2. Find the line: `MONGO_URI=mongodb://127.0.0.1:27017/restaurant`
3. Replace with your Atlas connection string
4. Your password should be from Step 3
5. **⚠️ IMPORTANT: If your password has special characters (@, #, !, $, %), URL-encode them:**
   - Example: `Pass@123` becomes `Pass%40123`
   - Complete guide: See `FIX_PASSWORD_ERROR.md`
6. Add `&authSource=admin` at the end

**Example (with encoded password):**

```
MONGO_URI=mongodb+srv://restaurant_user:Pass%40word123@cluster0.xxxxx.mongodb.net/restaurant?retryWrites=true&w=majority&authSource=admin
```

**⚠️ IMPORTANT:**

- Replace `Pass%40word123` with your actual password (URL-encoded!)
- Replace `cluster0.xxxxx` with your actual cluster URL
- If password has `@` → encode as `%40`
- If password has `#` → encode as `%23`
- Keep this file secure - don't commit to GitHub!
- **See FIX_PASSWORD_ERROR.md for complete character encoding list**

### Step 7: Restart Backend

```bash
# Kill current backend (Ctrl+C in terminal)
# Then restart:
npm run server
```

**Expected Output:**

```
✅ Server running on http://localhost:5000
✅ MongoDB Connected Successfully
```

### Backend shows "Password contains unescaped characters"

**Solution:**

1. Your password has special characters that need URL-encoding
2. See `FIX_PASSWORD_ERROR.md` for quick encoding guide
3. Encode: `@` → `%40`, `#` → `%23`, `!` → `%21`, etc.
4. Update MONGO_URI with encoded password
5. Restart backend

---

## 🆘 Troubleshooting

### Backend shows "Cannot reach server"

**Solution:**

1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Add your IP or `0.0.0.0/0`
4. Wait 5 minutes for changes
5. Restart backend

### Backend shows "Authentication failed"

**Solution:**

1. Check connection string has correct password
2. Check username matches created user
3. Verify user role is "Editor"
4. Make sure `&authSource=admin` is in URL

### Still not working?

1. See `MONGODB_ATLAS_SETUP.md` for detailed guide
2. Check MongoDB Atlas logs in Cluster → Logs
3. Verify network connectivity: Try pinging cluster from command line

---

## ✨ After Connection Works

Once "✅ MongoDB Connected Successfully" shows:

1. **Register new users** - They're now saved in database
2. **Add menu items** - Persist across restarts
3. **Place orders** - Data saved permanently
4. **Check MongoDB Atlas** - Go to Collections to view data

### Test in Frontend

```bash
cd frontend
npm start
```

Then:

1. Register account with new email
2. Login
3. Add items to cart
4. Refresh page - data is still there! ✅
5. Check MongoDB Atlas Collections

---

## 📱 Production Setup (When Ready)

For deploying to production:

- [ ] Use specific IP whitelist (not 0.0.0.0/0)
- [ ] Use strong passwords (20+ characters)
- [ ] Keep .env file secure
- [ ] Don't commit .env to GitHub
- [ ] Monitor cluster activity in Atlas dashboard

---

## 🆗 You're Done!

Once connection works, the system is:

- ✅ Fully functional
- ✅ Data persists
- ✅ Production ready (almost)

**Next: Deploy to production when ready!**
