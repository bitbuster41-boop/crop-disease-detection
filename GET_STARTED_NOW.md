# 🚀 GET STARTED NOW - 5 Minute Setup

Follow these steps to get your application running in 5 minutes!

## ⚡ Quick Setup (Choose Your Path)

### Path A: Using Local MongoDB (Recommended for Beginners)

#### Step 1: Install MongoDB (if not installed)
**Windows:**
```bash
# Download from: https://www.mongodb.com/try/download/community
# Run installer → Choose "Complete" → Install as Service
```

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongod
```

#### Step 2: Verify MongoDB is Running
```bash
mongosh
# If you see MongoDB shell, you're good! Type 'exit' to quit
```

#### Step 3: Backend Setup
```bash
# Navigate to backend
cd "d:\ytl project\crop-disease-detection\backend"

# Dependencies already installed! ✅

# Start the server
node server.js
```

**Expected Output:**
```
Server running on port 5000
MongoDB connected
```

✅ **If you see both messages, backend is ready!**

#### Step 4: Frontend Setup (New Terminal)
```bash
# Navigate to frontend
cd "d:\ytl project\crop-disease-detection\frontend"

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v8.0.0  ready in XXX ms

➜  Local:   http://localhost:5173/
```

✅ **Open http://localhost:5173 in your browser!**

---

### Path B: Using MongoDB Atlas (Cloud - No Installation)

#### Step 1: Create Free MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (free)
3. Create a free cluster (M0)
4. Create database user:
   - Username: `cropuser`
   - Password: `CropPass123` (or your choice)
5. Whitelist IP: Click "Allow Access from Anywhere"
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string

#### Step 2: Update .env File
```bash
# Open: d:\ytl project\crop-disease-detection\backend\.env

# Replace the MONGO_URI line with your Atlas connection string:
MONGO_URI=mongodb+srv://cropuser:CropPass123@cluster0.xxxxx.mongodb.net/crop-disease-db?retryWrites=true&w=majority
```

**Important:** Replace `CropPass123` with your actual password and update the cluster URL!

#### Step 3: Start Backend
```bash
cd "d:\ytl project\crop-disease-detection\backend"
node server.js
```

**Expected Output:**
```
Server running on port 5000
MongoDB connected
```

#### Step 4: Start Frontend (New Terminal)
```bash
cd "d:\ytl project\crop-disease-detection\frontend"
npm install
npm run dev
```

**Open http://localhost:5173 in your browser!**

---

## 🎯 First Test - Create Your Account

### Step 1: Sign Up
1. Click "Sign Up" or go to: http://localhost:5173/signup
2. Enter:
   - Email: `your-email@example.com`
   - Password: `password123`
3. Click "Create Account"

✅ **You should be automatically redirected to the dashboard!**

### Step 2: Explore Dashboard
1. You should see:
   - Sidebar with "Dashboard" and "Profile"
   - "Plant Disease Detection" heading
   - Upload area
2. Try uploading an image:
   - Click "Select Image"
   - Choose any plant image
   - See the preview

### Step 3: Update Profile
1. Click "Profile" in sidebar
2. Fill in:
   - First Name: Your name
   - Last Name: Your last name
   - Phone: Your phone
3. Click "Save Profile"

✅ **You should see "Profile updated successfully!"**

### Step 4: Test Logout
1. Click "Logout" in sidebar
2. You should be redirected to login page
3. Try accessing http://localhost:5173/dashboard
4. You should be redirected to login (protected route working!)

### Step 5: Login Again
1. Go to: http://localhost:5173/login
2. Enter your email and password
3. Click "Login"

✅ **You should be back in the dashboard!**

---

## 🐛 Troubleshooting

### Problem: "MongoDB connection error"

**Solution 1 (Local MongoDB):**
```bash
# Windows - Start MongoDB service
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Solution 2 (Atlas):**
- Check your .env file
- Verify connection string is correct
- Ensure password doesn't have special characters
- Check IP whitelist in Atlas

### Problem: "Port 5000 already in use"

**Solution:**
```bash
# Windows - Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

### Problem: "Cannot find module"

**Solution:**
```bash
# Reinstall dependencies
cd backend
npm install

cd ../frontend
npm install
```

### Problem: Frontend shows blank page

**Solution:**
1. Open browser console (F12)
2. Check for errors
3. Verify backend is running
4. Check if you're on http://localhost:5173

### Problem: "Invalid credentials" when logging in

**Solution:**
- Make sure you're using the correct email/password
- Try creating a new account
- Check backend console for errors

---

## ✅ Success Checklist

After setup, verify these:

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] MongoDB connected (check backend console)
- [ ] Can access http://localhost:5173
- [ ] Can create new account
- [ ] Redirected to dashboard after signup
- [ ] Can see dashboard with sidebar
- [ ] Can upload image and see preview
- [ ] Can access profile page
- [ ] Can update profile information
- [ ] Can logout
- [ ] Can login again
- [ ] Protected routes redirect to login when not authenticated

---

## 📱 What to Do Next

### Immediate Actions:
1. ✅ Test all features (signup, login, dashboard, profile, logout)
2. ✅ Upload a few test images
3. ✅ Update your profile information
4. ✅ Check MongoDB to see your data (use MongoDB Compass)

### Short Term:
1. 🤖 Train your crop disease detection model
2. 🔌 Integrate model with `/api/predict` endpoint
3. 🎨 Customize UI colors/branding if needed
4. 📊 Test with real plant images

### Long Term:
1. 🚀 Deploy to production (Heroku, AWS, etc.)
2. 📧 Add email notifications
3. 💾 Add save analysis history feature
4. 📱 Make it a Progressive Web App (PWA)

---

## 🎓 Learning Resources

### Understanding the Code:
- **Backend:** Check `backend/server.js` - main entry point
- **Frontend:** Check `frontend/src/App.jsx` - routing setup
- **Auth:** Check `backend/routes/auth.js` - authentication logic
- **Dashboard:** Check `frontend/src/pages/Dashboard.jsx` - upload UI

### Documentation:
- 📖 [README.md](README.md) - Complete overview
- 🔧 [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md) - Detailed setup
- 🧪 [TESTING_GUIDE.md](TESTING_GUIDE.md) - Testing procedures
- 💾 [MONGODB_SETUP.md](MONGODB_SETUP.md) - Database setup
- 📋 [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Quick commands

---

## 💡 Pro Tips

1. **Keep terminals open:** One for backend, one for frontend
2. **Use MongoDB Compass:** Visual tool to see your database
3. **Check browser console:** F12 for debugging
4. **Save your .env:** Don't commit it to Git
5. **Test incrementally:** Test each feature as you build

---

## 🆘 Need Help?

### Check These First:
1. Is MongoDB running? → `mongosh` to verify
2. Is backend running? → Check terminal for "MongoDB connected"
3. Is frontend running? → Check http://localhost:5173
4. Any errors in console? → F12 in browser

### Common Issues:
- **Can't login:** Check if you signed up first
- **Blank page:** Check browser console for errors
- **Upload not working:** Check file size (<10MB) and format (JPG/PNG/WebP)
- **Profile not saving:** Check backend terminal for errors

---

## 🎉 You're Ready!

```
┌─────────────────────────────────────────────────────────┐
│                                                          │
│  🎊 Congratulations! Your Crop Disease Detection        │
│     System is now running!                              │
│                                                          │
│  ✅ Authentication: Working                             │
│  ✅ Dashboard: Working                                  │
│  ✅ Profile: Working                                    │
│  ✅ Image Upload: Working                               │
│  ✅ Database: Connected                                 │
│                                                          │
│  🚀 Next: Integrate your ML model and you're done!     │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

**Start exploring your application at: http://localhost:5173** 🌟

---

## 📞 Quick Commands Reference

```bash
# Start Backend
cd "d:\ytl project\crop-disease-detection\backend"
node server.js

# Start Frontend (new terminal)
cd "d:\ytl project\crop-disease-detection\frontend"
npm run dev

# Check MongoDB
mongosh

# View database
use crop-disease-db
db.users.find().pretty()
```

**Happy Coding! 🚀**
