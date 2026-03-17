# 🚀 Quick Start with Supabase

## What Changed?

Your application now uses **Supabase** instead of MongoDB for authentication!

### Benefits:
✅ No MongoDB installation needed
✅ Built-in authentication
✅ Real-time capabilities
✅ Free tier available
✅ Hosted database
✅ Easy to use

## 5-Minute Setup

### 1. Create Supabase Account (2 minutes)
```
1. Go to https://supabase.com
2. Sign up (free)
3. Create new project: "crop-disease-detection"
4. Wait for project to be ready
```

### 2. Get Your Keys (1 minute)
```
1. Go to Settings → API
2. Copy "Project URL"
3. Copy "anon public" key
4. Copy "service_role" key
```

### 3. Configure Frontend (30 seconds)
```bash
# Edit: frontend/.env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### 4. Configure Backend (30 seconds)
```bash
# Edit: backend/.env
SUPABASE_URL=your_project_url_here
SUPABASE_SERVICE_KEY=your_service_role_key_here
PORT=5000
```

### 5. Create Database Table (1 minute)
```sql
-- In Supabase Dashboard → SQL Editor, run:

CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);
```

### 6. Start Your App (30 seconds)
```bash
# Terminal 1 - Backend
cd backend
node server.js

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 7. Test It! (30 seconds)
```
1. Visit http://localhost:5173
2. Click "Sign Up"
3. Create account
4. You're in! 🎉
```

## What Works Now?

✅ **Signup** - Create new accounts
✅ **Login** - Authenticate users
✅ **Dashboard** - Protected route
✅ **Profile** - Update user info
✅ **Image Upload** - Upload and analyze
✅ **Logout** - Sign out securely

## File Changes Summary

### Frontend:
- ✅ Added `src/lib/supabase.js` - Supabase client
- ✅ Updated `pages/Login.jsx` - Supabase auth
- ✅ Updated `pages/Signup.jsx` - Supabase auth
- ✅ Updated `pages/Dashboard.jsx` - Session handling
- ✅ Updated `pages/Profile.jsx` - Session handling
- ✅ Updated `components/Sidebar.jsx` - Supabase signOut
- ✅ Updated `components/ProtectedRoute.jsx` - Session check
- ✅ Added `.env` - Supabase config

### Backend:
- ✅ Added `config/supabase.js` - Supabase client
- ✅ Updated `server.js` - Supabase auth
- ✅ Updated `.env` - Supabase config
- ✅ Removed MongoDB dependencies
- ✅ Removed JWT dependencies

## Testing Flow

### 1. Signup
```
http://localhost:5173/signup
Email: test@example.com
Password: password123
→ Should redirect to dashboard
```

### 2. Check Supabase
```
Supabase Dashboard → Authentication → Users
→ Should see your new user
```

### 3. Dashboard
```
→ Upload an image
→ Click "Analyze Image"
→ See mock results
```

### 4. Profile
```
→ Click "Profile" in sidebar
→ Update your information
→ Click "Save Profile"
→ Should see success message
```

### 5. Check Database
```
Supabase Dashboard → Table Editor → profiles
→ Should see your profile data
```

### 6. Logout
```
→ Click "Logout"
→ Should redirect to login
→ Try accessing /dashboard
→ Should redirect to login (protected!)
```

### 7. Login Again
```
http://localhost:5173/login
→ Use same credentials
→ Should access dashboard
```

## Common Issues & Fixes

### Issue: "Invalid API key"
**Fix:**
```bash
# Check your .env files
# Make sure keys are correct
# Restart both servers
```

### Issue: "relation 'profiles' does not exist"
**Fix:**
```sql
-- Run the SQL query in Supabase SQL Editor
-- See Step 5 above
```

### Issue: Can't login after signup
**Fix:**
```
1. Go to Supabase Dashboard
2. Authentication → Providers → Email
3. Turn OFF "Confirm email" (for development)
4. Save
```

### Issue: CORS error
**Fix:**
```javascript
// Backend already has CORS enabled
// Make sure backend is running on port 5000
```

## Advantages Over MongoDB

| Feature | MongoDB | Supabase |
|---------|---------|----------|
| Setup | Install locally | Cloud-based |
| Auth | Manual JWT | Built-in |
| Database | Self-hosted | Managed |
| Real-time | Need Socket.io | Built-in |
| Cost | Free (local) | Free tier |
| Scaling | Manual | Automatic |

## API Endpoints

All endpoints work the same way:

```javascript
// Signup
POST /api/auth/signup
Body: { email, password }

// Login
POST /api/auth/login
Body: { email, password }

// Get Profile (needs token)
GET /api/auth/profile
Headers: { Authorization: "Bearer <token>" }

// Update Profile (needs token)
PUT /api/auth/profile
Headers: { Authorization: "Bearer <token>" }
Body: { firstName, lastName, phone }

// Predict (needs token)
POST /api/predict
Headers: { Authorization: "Bearer <token>" }
Body: FormData with image
```

## Environment Variables

### Frontend (.env)
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
```

### Backend (.env)
```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbGc...
PORT=5000
```

## Supabase Dashboard Quick Links

- **Users**: Authentication → Users
- **Profiles**: Table Editor → profiles
- **Logs**: Logs → API Logs
- **SQL**: SQL Editor
- **Settings**: Settings → API

## Next Steps

1. ✅ Complete Supabase setup
2. ✅ Test all features
3. ✅ Verify data in Supabase
4. 🔄 Integrate your ML model
5. 🚀 Deploy to production

## Production Checklist

Before deploying:
- [ ] Enable email confirmation
- [ ] Set up custom SMTP
- [ ] Configure password requirements
- [ ] Review RLS policies
- [ ] Set up proper error handling
- [ ] Add rate limiting
- [ ] Enable 2FA
- [ ] Set up monitoring

## Resources

- **Full Setup Guide**: See `SUPABASE_SETUP.md`
- **Supabase Docs**: https://supabase.com/docs
- **React Guide**: https://supabase.com/docs/guides/getting-started/quickstarts/reactjs

---

**You're all set! Start building! 🚀**
