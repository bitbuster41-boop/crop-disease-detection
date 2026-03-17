# 🚀 Supabase Setup Guide

## Step 1: Create Supabase Project

1. **Go to Supabase:**
   - Visit: https://supabase.com
   - Click "Start your project"
   - Sign up or login

2. **Create New Project:**
   - Click "New Project"
   - Organization: Select or create one
   - Project Name: `crop-disease-detection`
   - Database Password: Create a strong password (save it!)
   - Region: Choose closest to you
   - Click "Create new project"
   - Wait 2-3 minutes for setup

## Step 2: Get Your API Keys

1. **Navigate to Settings:**
   - Click on "Settings" (gear icon) in sidebar
   - Click "API" section

2. **Copy Your Keys:**
   - **Project URL**: Copy this (looks like: `https://xxxxx.supabase.co`)
   - **anon public key**: Copy this (long string starting with `eyJ...`)
   - **service_role key**: Copy this (another long string)

## Step 3: Configure Frontend

1. **Open frontend/.env file:**
   ```bash
   d:\ytl project\crop-disease-detection\frontend\.env
   ```

2. **Add your Supabase credentials:**
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_public_key_here
   ```

   Replace:
   - `https://your-project-id.supabase.co` with your Project URL
   - `your_anon_public_key_here` with your anon public key

## Step 4: Configure Backend

1. **Open backend/.env file:**
   ```bash
   d:\ytl project\crop-disease-detection\backend\.env
   ```

2. **Add your Supabase credentials:**
   ```env
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_SERVICE_KEY=your_service_role_key_here
   PORT=5000
   ```

   Replace:
   - `https://your-project-id.supabase.co` with your Project URL
   - `your_service_role_key_here` with your service_role key

## Step 5: Create Profiles Table

1. **Go to SQL Editor:**
   - In Supabase dashboard, click "SQL Editor"
   - Click "New query"

2. **Run this SQL:**
   ```sql
   -- Create profiles table
   CREATE TABLE profiles (
     id UUID REFERENCES auth.users(id) PRIMARY KEY,
     first_name TEXT,
     last_name TEXT,
     phone TEXT,
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

   -- Create policy for users to read their own profile
   CREATE POLICY "Users can view own profile"
     ON profiles FOR SELECT
     USING (auth.uid() = id);

   -- Create policy for users to update their own profile
   CREATE POLICY "Users can update own profile"
     ON profiles FOR UPDATE
     USING (auth.uid() = id);

   -- Create policy for users to insert their own profile
   CREATE POLICY "Users can insert own profile"
     ON profiles FOR INSERT
     WITH CHECK (auth.uid() = id);
   ```

3. **Click "Run"** (or press Ctrl+Enter)

## Step 6: Enable Email Authentication

1. **Go to Authentication:**
   - Click "Authentication" in sidebar
   - Click "Providers"

2. **Configure Email Provider:**
   - Email provider should be enabled by default
   - Confirm email: Toggle ON or OFF (for development, you can turn OFF)
   - Click "Save"

## Step 7: Test Your Setup

### Start Backend:
```bash
cd backend
node server.js
```

**Expected output:**
```
Server running on port 5000
Using Supabase authentication
```

### Start Frontend:
```bash
cd frontend
npm run dev
```

**Visit:** http://localhost:5173

## Step 8: Create Your First User

1. **Go to Signup page:**
   - http://localhost:5173/signup

2. **Create account:**
   - Email: your-email@example.com
   - Password: password123 (minimum 6 characters)
   - Click "Create Account"

3. **Check Supabase Dashboard:**
   - Go to Authentication → Users
   - You should see your new user!

## Verification Checklist

- [ ] Supabase project created
- [ ] API keys copied
- [ ] Frontend .env configured
- [ ] Backend .env configured
- [ ] Profiles table created
- [ ] RLS policies enabled
- [ ] Backend running without errors
- [ ] Frontend running without errors
- [ ] Can create new account
- [ ] Can login
- [ ] Can access dashboard
- [ ] Can update profile
- [ ] Can logout

## Troubleshooting

### Error: "Invalid API key"
- Check your .env files
- Make sure you copied the correct keys
- Restart both frontend and backend

### Error: "relation 'profiles' does not exist"
- Run the SQL query in Step 5 again
- Check SQL Editor for any errors

### Error: "User already registered"
- User already exists with that email
- Try a different email
- Or delete user from Supabase dashboard

### Can't login after signup
- Check if email confirmation is required
- Go to Authentication → Providers → Email
- Turn OFF "Confirm email" for development

## Supabase Dashboard Features

### View Users:
- Authentication → Users
- See all registered users
- Delete users if needed

### View Profiles:
- Table Editor → profiles
- See user profile data
- Edit data manually if needed

### View Logs:
- Logs → API Logs
- See all API requests
- Debug authentication issues

## Security Notes

### For Development:
- Using anon key in frontend is safe
- Service role key should NEVER be in frontend
- .env files are gitignored

### For Production:
- Enable email confirmation
- Set up custom SMTP
- Configure password requirements
- Enable 2FA
- Set up proper RLS policies

## API Endpoints Working

✅ **POST /api/auth/signup** - Create account
✅ **POST /api/auth/login** - Login user
✅ **GET /api/auth/profile** - Get profile (protected)
✅ **PUT /api/auth/profile** - Update profile (protected)
✅ **POST /api/predict** - Upload image (protected)

## Next Steps

1. ✅ Test signup
2. ✅ Test login
3. ✅ Test dashboard
4. ✅ Test profile update
5. ✅ Test image upload
6. ✅ Test logout
7. 🔄 Integrate your ML model

## Useful Supabase Commands

### Check if user is authenticated:
```javascript
const { data: { session } } = await supabase.auth.getSession()
console.log(session)
```

### Get current user:
```javascript
const { data: { user } } = await supabase.auth.getUser()
console.log(user)
```

### Sign out:
```javascript
await supabase.auth.signOut()
```

## Support

- Supabase Docs: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- GitHub Issues: https://github.com/supabase/supabase/issues

---

**Your Supabase authentication is now fully integrated! 🎉**
