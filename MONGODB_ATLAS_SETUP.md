# 🚀 MongoDB Atlas Setup Guide

## ⚡ Quick Setup (5 minutes)

### Step 1: Create MongoDB Atlas Account

1. Go to [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"**
3. Create account with:
   - Email address
   - Create strong password
   - Organization name (e.g., "Restaurant")

### Step 2: Create a Cluster

1. After signing in, click **"Create a Deployment"**
2. Choose **"Free"** tier (M0 - free forever)
3. Select **Cloud Provider & Region**:
   - Provider: AWS
   - Region: Choose closest to you (e.g., `us-east-1`)
4. Click **"Create Deployment"**
5. Wait 3-5 minutes for cluster to create ⏳

### Step 3: Create Database User

1. Click **"Add User"** in Security tab
2. Enter credentials:
   - **Username**: `restaurant_user` (or any name)
   - **Password**: Use **"Autogenerate Secure Password"** (copy it!)
   - **Role**: `Editor`
3. Click **"Add User"**

### Step 4: Whitelist Your IP

1. Go to **"Network Access"** tab
2. Click **"Add IP Address"**
3. Choose one:
   - **Option A**: "Allow Access from Anywhere" (easier for testing)
     - Click **"Add Entry"** for `0.0.0.0/0`
   - **Option B**: Add specific IP (more secure)
     - Find your IP: [whatismyipaddress.com](https://whatismyipaddress.com)
     - Add your IP
4. Click **"Confirm"**

### Step 5: Get Connection String

1. Go to **"Databases"** tab
2. Click **"Connect"** button on your cluster
3. Choose **"Drivers"**
4. Select:
   - Driver: **Node.js**
   - Version: **5.x**
5. Copy the connection string
6. It should look like:
   ```
   mongodb+srv://restaurant_user:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update .env File

1. Open `backend/.env`
2. Replace `MONGO_URI` with your connection string
3. **Replace `PASSWORD`** with your actual password from Step 3
4. Should look like:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://restaurant_user:your_actual_password@cluster0.xxxxx.mongodb.net/restaurant?retryWrites=true&w=majority&authSource=admin
   JWT_SECRET=smartrestaurantsecret
   ```

### Step 7: Restart Backend

```bash
cd backend
npm run server
```

**Expected Output:**

```
✅ Server running on http://localhost:5000
✅ MongoDB Connected Successfully
```

---

## 🔧 Troubleshooting

### Issue 1: "Could not connect to any servers"

**Solution:**

- [ ] Check IP is whitelisted in "Network Access"
- [ ] Restart backend server
- [ ] Check connection string has correct password
- [ ] Verify cluster is in "Available" state

### Issue 2: "Authentication failed"

**Solution:**

- [ ] Password in connection string matches your user password
- [ ] Username in connection string matches created username
- [ ] Try clearing MongoDB connection cache:
  ```bash
  # Kill the process and restart
  npm run server
  ```

### Issue 3: "TLS alert internal error"

**Solution:**

```bash
# Update packages
npm install mongoose@latest

# Or update Node.js to latest LTS
# Download from nodejs.org
```

### Issue 4: IP Whitelist Problems

**Solution:**

- Go to Network Access
- Delete old entries
- Add `0.0.0.0/0` (allow anywhere)
- Wait 5 minutes for propagation
- Restart server

---

## 📋 Connection String Breakdown

```
mongodb+srv://
  ↓ (MongoDB Atlas protocol)

restaurant_user:my_password@
  ↓ (username:password)

cluster0.xxxxx.mongodb.net/
  ↓ (cluster URL)

restaurant?
  ↓ (database name)

retryWrites=true&w=majority&authSource=admin
  ↓ (connection parameters)
```

---

## ✅ Verify Connection

### Option 1: Check Backend Logs

```
✅ MongoDB Connected Successfully
```

### Option 2: Test with Postman

```
GET http://localhost:5000/health
```

Should return:

```json
{
  "status": "Server running",
  "database": "connected"
}
```

### Option 3: View MongoDB Atlas

1. Go to Databases → Collections
2. You should see `restaurant` database
3. Browse collections to see data

---

## 🔐 Security Best Practices

✅ **DO:**

- Use strong passwords (use "Autogenerate")
- Keep connection string private (don't commit to GitHub)
- Use environment variables (.env file)
- Set IP whitelist to specific IPs in production

❌ **DON'T:**

- Don't share connection string in public code
- Don't use `0.0.0.0/0` in production
- Don't use same password as other services
- Don't commit .env file to Git

---

## 📊 Monitoring

### View Cluster Health

1. MongoDB Atlas Dashboard
2. Click cluster name
3. See "Cluster Stats"

### View Connections

1. Go to "Metrics"
2. Monitor "Connection count"
3. Check for errors

### Backup & Restore

1. Go to "Backup" tab
2. Automated backups enabled (free tier)
3. Can download backups anytime

---

## 🚀 Next Steps

Once connected:

1. ✅ Backend runs with real database
2. ✅ User registrations are persistent
3. ✅ Menu items are saved
4. ✅ All data persists across restarts

### Start Frontend

```bash
cd frontend
npm start
```

### Test the System

1. Register new user
2. Add menu items
3. Refresh page - data still there ✅
4. Check MongoDB Atlas Collections

---

## 💡 Pro Tips

### 1. Local Testing

- Whitelist: `0.0.0.0/0` (anywhere)
- Good for development

### 2. Production Setup

- Whitelist: Only your server IP
- Use separate credentials for prod
- Enable IP tracking

### 3. Data Management

- Atlas has free backup (7 days)
- Export data as JSON
- Import bulk data via mongoimport

### 4. Performance

- Use indexed queries
- Monitor connection pool
- Optimize slow queries in Atlas

---

## 📞 Help Resources

- [MongoDB Atlas Docs](https://www.mongodb.com/docs/atlas/)
- [Connection String Format](https://www.mongodb.com/docs/connection-string/)
- [Network Access Help](https://www.mongodb.com/docs/atlas/security-whitelist/)
- [Driver Documentation](https://www.mongodb.com/docs/drivers/node/)

---

## 🎉 Success Checklist

- [ ] MongoDB Atlas account created
- [ ] Free cluster deployed
- [ ] Database user created
- [ ] IP whitelisted
- [ ] Connection string copied
- [ ] .env file updated
- [ ] Backend started successfully
- [ ] "✅ MongoDB Connected" message shown
- [ ] Can see database in Atlas
- [ ] Frontend working with real data

**Once all checked, your database is fully configured!** 🎊
