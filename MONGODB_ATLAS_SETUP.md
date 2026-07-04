# MongoDB Atlas Setup Guide

## What is MongoDB Atlas?

MongoDB Atlas is a **free cloud database service** by MongoDB. No installation needed on your computer!

**Benefits:**
- ✅ **100% Free** (512MB storage on free tier)
- ✅ **No local installation** required
- ✅ **Accessible from anywhere**
- ✅ **Automatic backups**
- ✅ **Easy to set up** (5 minutes)

---

## Step-by-Step Setup

### Step 1: Create MongoDB Atlas Account

1. Go to **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with:
   - Email address
   - OR Google account
   - OR GitHub account
3. Verify your email (check inbox)

### Step 2: Create a Free Cluster

1. After login, click **"Build a Database"**
2. Choose **"M0 FREE"** tier (left option)
   - Storage: 512 MB
   - Shared RAM
   - No credit card required
3. Select a **Cloud Provider & Region**:
   - Provider: AWS / Google Cloud / Azure (any works)
   - Region: Choose closest to your location (e.g., Mumbai, Singapore)
4. Cluster Name: Leave default or name it `employee-management`
5. Click **"Create"**
6. Wait 1-3 minutes for cluster to deploy

### Step 3: Create Database User

1. You'll see a "Security Quickstart" screen
2. **Authentication Method**: Username and Password
3. Create credentials:
   - Username: `admin` (or any name you want)
   - Password: Click **"Autogenerate Secure Password"** 
   - **IMPORTANT**: Copy and save this password! You'll need it later
4. Click **"Create User"**

### Step 4: Add Your IP Address

1. Still on Security Quickstart screen
2. **Where would you like to connect from?**
3. Choose **"My Local Environment"**
4. Click **"Add My Current IP Address"**
   - This automatically detects and adds your IP
5. OR click **"Allow Access from Anywhere"** (easier for development)
   - IP Address: `0.0.0.0/0`
   - Description: `Allow all`
6. Click **"Add Entry"**
7. Click **"Finish and Close"**

### Step 5: Get Your Connection String

1. Click **"Database"** in the left sidebar
2. Find your cluster (e.g., Cluster0)
3. Click **"Connect"** button
4. Choose **"Connect your application"**
5. **Driver**: Node.js
6. **Version**: 6.7 or later
7. Copy the **connection string**. It looks like:
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your .env File

1. Open `server/.env` in your project
2. Find the line:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/employee_management?retryWrites=true&w=majority
   ```
3. Replace with YOUR connection string from Step 5:
   - Replace `<username>` with your database username (e.g., `admin`)
   - Replace `<password>` with the password you saved in Step 3
   - Replace `cluster0.xxxxx` with your actual cluster URL
   - Add `/employee_management` before the `?` (this is the database name)

**Example:**
```env
MONGODB_URI=mongodb+srv://admin:MyP@ssw0rd123@cluster0.abc123.mongodb.net/employee_management?retryWrites=true&w=majority
```

**⚠️ Important Notes:**
- If your password contains special characters like `@`, `#`, `$`, encode them:
  - `@` → `%40`
  - `#` → `%23`
  - `$` → `%24`
- Example: Password `P@ss#123` becomes `P%40ss%23123`

---

## Step 7: Install Dependencies & Seed Database

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

2. **Seed the database:**
   ```bash
   npm run seed
   ```

   Expected output:
   ```
   ✓ Connected to MongoDB
   🗑️  Clearing existing data...
   ✓ Existing data cleared
   👤 Creating admin user...
   ✓ Admin created: admin@me.com
   👥 Creating employees and tasks...
   ✅ Database seeded successfully!
   ```

---

## Step 8: Run Your Application

```bash
npm run dev
```

This starts:
- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:5173

Open http://localhost:5173 in your browser and login:
- **Admin**: admin@me.com / 123
- **Employee**: e@e.com / 123

---

## Verify in MongoDB Atlas

1. Go to **https://cloud.mongodb.com**
2. Click **"Database"** → Your cluster → **"Browse Collections"**
3. You should see:
   - Database: `employee_management`
   - Collection: `users`
   - Documents: 6 users (1 admin + 5 employees)

---

## Troubleshooting

### Error: "MongooseServerSelectionError"

**Cause**: IP address not whitelisted or wrong connection string

**Solution:**
1. Go to MongoDB Atlas
2. Click **"Network Access"** (left sidebar)
3. Click **"Add IP Address"**
4. Choose **"Allow Access from Anywhere"** (0.0.0.0/0)
5. Wait 2 minutes for changes to apply

### Error: "Authentication failed"

**Cause**: Wrong username or password

**Solution:**
1. Go to MongoDB Atlas
2. Click **"Database Access"** (left sidebar)
3. Check your username
4. Click **"Edit"** → **"Edit Password"** → Set new password
5. Update `MONGODB_URI` in `.env` with new password

### Error: "Could not connect to any servers"

**Cause**: Network issue or cluster is paused

**Solution:**
1. Check your internet connection
2. Go to MongoDB Atlas and verify cluster is running (green status)
3. Try restarting your cluster

### Connection String Issues

**Problem**: Special characters in password breaking the connection

**Solution**: URL-encode special characters:
```
@ → %40
# → %23
$ → %24
% → %25
```

Example:
- Password: `Pass@123#`
- Encoded: `Pass%40123%23`

---

## Free Tier Limits

MongoDB Atlas free tier includes:
- **Storage**: 512 MB
- **RAM**: Shared
- **Connections**: 500 concurrent
- **Bandwidth**: Reasonable usage

This is **more than enough** for development and small applications!

---

## Security Best Practices

1. ✅ **Never commit `.env` file** to Git (already in .gitignore)
2. ✅ **Use strong passwords** for database users
3. ✅ **Whitelist only necessary IPs** in production
4. ✅ **Rotate passwords** periodically
5. ✅ **Enable 2FA** on your MongoDB Atlas account

---

## Next Steps

Once everything is working:
1. Test login as admin and employee
2. Create tasks as admin
3. Accept/Complete/Fail tasks as employee
4. Verify data persists in MongoDB Atlas

**All done! Your app is now using a cloud database! 🎉**

---

## Need Help?

- MongoDB Atlas Docs: https://www.mongodb.com/docs/atlas/
- Mongoose Docs: https://mongoosejs.com/docs/
- Support: Create an issue in the repository
