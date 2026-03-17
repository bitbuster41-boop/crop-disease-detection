# Testing Guide

## Quick Start

### 1. Start MongoDB
Make sure MongoDB is running on your system:
- Local: `mongod` or start MongoDB service
- Cloud: Use MongoDB Atlas connection string in `.env`

### 2. Start Backend
```bash
cd backend
node server.js
```
You should see:
- "Server running on port 5000"
- "MongoDB connected"

### 3. Start Frontend
```bash
cd frontend
npm run dev
```
Visit: http://localhost:5173

## Test Flow

### Step 1: Sign Up
1. Click "Sign Up" or navigate to `/signup`
2. Enter email: `test@example.com`
3. Enter password: `password123`
4. Click "Create Account"
5. ✅ Should redirect to Dashboard automatically

### Step 2: Dashboard
1. You should see the sidebar with:
   - Dashboard (active/highlighted)
   - Profile
   - Logout
2. Main content shows "Plant Disease Detection"
3. Test image upload:
   - Click "Select Image" or drag & drop
   - Choose a plant image (JPG, PNG, or WebP)
   - Preview should appear in "Analysis Result" section

### Step 3: Profile
1. Click "Profile" in sidebar
2. Fill in your details:
   - First Name
   - Last Name
   - Phone Number
3. Click "Save Profile"
4. ✅ Should see "Profile updated successfully!"

### Step 4: Logout
1. Click "Logout" in sidebar
2. ✅ Should redirect to Login page
3. Try accessing `/dashboard` directly
4. ✅ Should redirect to Login (protected route)

### Step 5: Login
1. Enter your email and password
2. Click "Login"
3. ✅ Should redirect to Dashboard

## API Testing (Optional)

### Test Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Test Protected Route
```bash
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### MongoDB Connection Error
- Check if MongoDB is running
- Verify MONGO_URI in `.env` file
- For local MongoDB: `mongodb://localhost:27017/crop-disease-db`

### Port Already in Use
- Backend (5000): Change PORT in `.env`
- Frontend (5173): Vite will suggest another port

### CORS Error
- Ensure backend is running on port 5000
- Check frontend is making requests to `http://localhost:5000`

### Token Issues
- Clear localStorage: `localStorage.clear()` in browser console
- Try logging in again
