# MongoDB Setup Guide

## Option 1: Local MongoDB Installation (Recommended for Development)

### Windows

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select Windows version
   - Download and run the installer

2. **Install MongoDB:**
   - Choose "Complete" installation
   - Install as a Windows Service
   - Install MongoDB Compass (GUI tool)

3. **Verify Installation:**
   ```bash
   mongod --version
   ```

4. **Start MongoDB:**
   - MongoDB should start automatically as a service
   - Or manually: `net start MongoDB`

5. **Update .env file:**
   ```
   MONGO_URI=mongodb://localhost:27017/crop-disease-db
   ```

### macOS

1. **Install using Homebrew:**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

2. **Start MongoDB:**
   ```bash
   brew services start mongodb-community
   ```

3. **Verify:**
   ```bash
   mongosh
   ```

4. **Update .env file:**
   ```
   MONGO_URI=mongodb://localhost:27017/crop-disease-db
   ```

### Linux (Ubuntu/Debian)

1. **Import MongoDB public key:**
   ```bash
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
   ```

2. **Create list file:**
   ```bash
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   ```

3. **Install MongoDB:**
   ```bash
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   ```

4. **Start MongoDB:**
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

5. **Update .env file:**
   ```
   MONGO_URI=mongodb://localhost:27017/crop-disease-db
   ```

## Option 2: MongoDB Atlas (Cloud - Free Tier)

### Setup Steps

1. **Create Account:**
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free

2. **Create Cluster:**
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select your preferred region
   - Click "Create Cluster"

3. **Create Database User:**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `cropuser`
   - Password: Generate or create strong password
   - User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Address:**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP
   - Click "Confirm"

5. **Get Connection String:**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://cropuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update .env file:**
   ```
   MONGO_URI=mongodb+srv://cropuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/crop-disease-db?retryWrites=true&w=majority
   ```
   Replace:
   - `YOUR_PASSWORD` with your actual password
   - `cluster0.xxxxx` with your cluster address
   - Keep `crop-disease-db` as the database name

## Verify MongoDB Connection

### Test Connection

1. **Start your backend:**
   ```bash
   cd backend
   node server.js
   ```

2. **Look for:**
   ```
   Server running on port 5000
   MongoDB connected
   ```

3. **If you see "MongoDB connected"** ✅ You're good to go!

### Troubleshooting

**Error: "MongooseServerSelectionError"**
- Check if MongoDB is running (local)
- Verify connection string in .env
- Check network access (Atlas)
- Verify username/password (Atlas)

**Error: "Authentication failed"**
- Double-check username and password
- Ensure password doesn't contain special characters that need URL encoding
- In Atlas, verify user has correct permissions

**Error: "Connection timeout"**
- Check firewall settings
- Verify IP whitelist (Atlas)
- Check if MongoDB service is running (local)

## MongoDB Compass (GUI Tool)

### Connect with Compass

1. **Open MongoDB Compass**

2. **Connection String:**
   - Local: `mongodb://localhost:27017`
   - Atlas: Use the connection string from Atlas

3. **Connect**

4. **View Your Data:**
   - Database: `crop-disease-db`
   - Collection: `users`
   - You'll see user documents after signup

## Useful MongoDB Commands

### Using MongoDB Shell (mongosh)

```bash
# Connect to local MongoDB
mongosh

# Show databases
show dbs

# Use your database
use crop-disease-db

# Show collections
show collections

# View all users
db.users.find()

# View users (formatted)
db.users.find().pretty()

# Count users
db.users.countDocuments()

# Delete all users (careful!)
db.users.deleteMany({})

# Delete specific user
db.users.deleteOne({ email: "test@example.com" })
```

## Environment Variables Reference

### backend/.env

```env
# Local MongoDB
MONGO_URI=mongodb://localhost:27017/crop-disease-db

# OR MongoDB Atlas
MONGO_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/crop-disease-db?retryWrites=true&w=majority

# JWT Secret (change this!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Server Port
PORT=5000
```

## Security Best Practices

### For Production

1. **Change JWT_SECRET:**
   - Use a long, random string
   - Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

2. **MongoDB Atlas:**
   - Use specific IP whitelist (not "Allow from Anywhere")
   - Use strong passwords
   - Enable 2FA on your Atlas account

3. **Environment Variables:**
   - Never commit .env to Git
   - Use different .env for development and production
   - Keep credentials secure

4. **MongoDB User:**
   - Create separate users for different environments
   - Use least privilege principle
   - Rotate passwords regularly

## Quick Start Checklist

- [ ] MongoDB installed/Atlas account created
- [ ] MongoDB running (local) or cluster created (Atlas)
- [ ] Connection string added to .env
- [ ] JWT_SECRET set in .env
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend starts without errors
- [ ] "MongoDB connected" message appears
- [ ] Can create user via signup
- [ ] User appears in database

## Need Help?

- MongoDB Documentation: https://docs.mongodb.com/
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com/
- MongoDB Community: https://www.mongodb.com/community/forums/
