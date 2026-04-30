# ⚡ Quick Fix: MongoDB Password Encoding

## 🚨 Error You're Getting

```
⚠️ MongoDB Connection Failed: Password contains unescaped characters
```

## ✅ Quick Fix (2 minutes)

### If your password has these characters:

```
@ # ! $ % & : / ? = +
```

### You MUST encode them before using in connection string!

---

## 🔤 The Most Common Ones

| Your Password | Encoded Version                  |
| ------------- | -------------------------------- |
| `Pass@123`    | `Pass%40123`                     |
| `P@ss#word`   | `P%40ss%23word`                  |
| `MyPass!@#$`  | `MyPass%21%40%23%24`             |
| `abc123`      | `abc123` (✅ no encoding needed) |

---

## 📋 Step-by-Step

### 1️⃣ Get your password from MongoDB Atlas

- Go to "Database Access"
- Find your password (the one you created)
- Don't copy from connection string yet!

### 2️⃣ Check for special characters

Does it contain: `@ # ! $ % & : / ? = +` ?

- **YES** → Go to Step 3
- **NO** → Use it as-is

### 3️⃣ Encode your password

**Option A: Online Tool (Easiest)**

1. Go to https://www.urlencoder.org/
2. Paste ONLY your password (not the whole URL)
3. Click "Encode"
4. Copy the result

**Option B: Encode Manually**
Use this reference table:

```
@ → %40
# → %23
! → %21
$ → %24
% → %25
& → %26
: → %3A
/ → %2F
? → %3F
= → %3D
+ → %2B
```

### 4️⃣ Update .env file

**Before:**

```
MONGO_URI=mongodb+srv://restaurant_user:your_plain_password@cluster0.xxxxx.mongodb.net/restaurant
```

**After:**

```
MONGO_URI=mongodb+srv://restaurant_user:your_encoded_password@cluster0.xxxxx.mongodb.net/restaurant?retryWrites=true&w=majority&authSource=admin
```

### 5️⃣ Restart backend

```bash
npm run server
```

✅ Should now show: `MongoDB Connected Successfully`

---

## 💡 Examples

### Example 1: Simple password (no special chars)

```
Password: MySecurePassword123
Encoded: MySecurePassword123 (same!)
Connection: mongodb+srv://restaurant_user:MySecurePassword123@cluster0.xxxxx.mongodb.net/...
```

### Example 2: Password with @

```
Password: Pass@word
Encoded: Pass%40word
Connection: mongodb+srv://restaurant_user:Pass%40word@cluster0.xxxxx.mongodb.net/...
```

### Example 3: Password with multiple special chars

```
Password: P@ss#word!123
Encoded: P%40ss%23word%21123
Connection: mongodb+srv://restaurant_user:P%40ss%23word%21123@cluster0.xxxxx.mongodb.net/...
```

---

## 🆘 Verify Your Connection String

Your final MONGO_URI should look like:

```
mongodb+srv://restaurant_user:ENCODED_PASSWORD@cluster0.xxxxx.mongodb.net/restaurant?retryWrites=true&w=majority&authSource=admin
```

Check:

- [ ] Username is correct
- [ ] Password is encoded (has %XX if needed)
- [ ] @ symbol in password is %40
- [ ] Cluster URL is correct
- [ ] Database name is "restaurant"
- [ ] Has "?authSource=admin" at end

---

## 🎯 Full URL Format Example

```
mongodb+srv://restaurant_user:Pass%40word%23123@cluster0.abc123def.mongodb.net/restaurant?retryWrites=true&w=majority&authSource=admin
```

Breaking it down:

- `mongodb+srv://` - Protocol
- `restaurant_user` - Username
- `:` - Separator
- `Pass%40word%23123` - **ENCODED** password
- `@` - Separator
- `cluster0.abc123def.mongodb.net` - Your cluster
- `/restaurant` - Database name
- `?retryWrites=true&w=majority&authSource=admin` - Connection options

---

## ✨ After It Works

Once you see `✅ MongoDB Connected Successfully`:

- Your database is connected
- User registrations will be saved
- Menu items will persist
- All data is now in MongoDB!

---

**See PASSWORD_ENCODING.md for the complete character reference table!** 📖
