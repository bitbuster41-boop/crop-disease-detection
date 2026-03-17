# 🌿 Crop Disease Detection System (Supabase Edition)

A full-stack web application for detecting plant diseases using AI, powered by **Supabase authentication**.

## ✨ Features

- 🔐 **Supabase Authentication** - Secure user signup and login
- 📊 **Dashboard** - Upload and analyze plant images
- 👤 **Profile Management** - Update user information
- 🖼️ **Image Upload** - Drag & drop with validation
- 🔒 **Protected Routes** - Secure access control
- 🎨 **Modern UI** - Responsive design with Tailwind CSS
- ☁️ **Cloud-Based** - No local database installation needed

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- Supabase account (free)

### 1. Clone & Install
```bash
cd "d:\ytl project\crop-disease-detection"

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Setup Supabase (5 minutes)

**Create Project:**
1. Go to https://supabase.com
2. Sign up (free)
3. Create new project: "crop-disease-detection"
4. Wait for setup to complete

**Get API Keys:**
1. Settings → API
2. Copy "Project URL"
3. Copy "anon public" key
4. Copy "service_role" key

**Configure Frontend:**
```bash
# Edit: frontend/.env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

**Configure Backend:**
```bash
# Edit: backend/.env
SUPABASE_URL=your_project_url
SUPABASE_SERVICE_KEY=your_service_key
PORT=5000
```

**Create Database Table:**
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
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
```

### 3. Start Application
```bash
# Terminal 1 - Backend
cd backend
node server.js

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 4. Access Application
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📚 Documentation

- **[SUPABASE_QUICKSTART.md](SUPABASE_QUICKSTART.md)** - 5-minute setup guide
- **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)** - Detailed setup instructions
- **[SUPABASE_MIGRATION.md](SUPABASE_MIGRATION.md)** - Migration details
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Testing procedures
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Code organization

## 🛠️ Tech Stack

### Frontend
- React 19.2.4
- React Router 7.13.1
- Supabase JS 2.39.0
- Axios 1.13.6
- Tailwind CSS 3.4.4
- Vite 8.0.0

### Backend
- Node.js
- Express.js 5.2.1
- Supabase JS 2.39.0
- Multer 2.1.1
- CORS 2.8.6

### Database & Auth
- Supabase (PostgreSQL)
- Supabase Authentication
- Row Level Security (RLS)

## 📂 Project Structure

```
crop-disease-detection/
├── frontend/
│   ├── src/
│   │   ├── lib/
│   │   │   └── supabase.js          # Supabase client
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx   # Route protection
│   │   │   └── Sidebar.jsx          # Navigation
│   │   ├── pages/
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── Signup.jsx           # Signup page
│   │   │   ├── Dashboard.jsx        # Main dashboard
│   │   │   └── Profile.jsx          # User profile
│   │   └── App.jsx                  # Main app
│   └── .env                         # Supabase config
│
├── backend/
│   ├── config/
│   │   └── supabase.js              # Supabase client
│   ├── uploads/                     # Image storage
│   ├── server.js                    # Main server
│   └── .env                         # Supabase config
│
└── ai-model/                        # ML model (future)
```

## 🔌 API Endpoints

```
POST   /api/auth/signup     - Create new account
POST   /api/auth/login      - Login user
GET    /api/auth/profile    - Get user profile (protected)
PUT    /api/auth/profile    - Update profile (protected)
POST   /api/predict         - Analyze plant image (protected)
```

## 🧪 Testing

### Create Account
1. Visit http://localhost:5173/signup
2. Email: test@example.com
3. Password: password123
4. Click "Create Account"

### Login
1. Visit http://localhost:5173/login
2. Enter credentials
3. Access dashboard

### Upload Image
1. Go to Dashboard
2. Drag & drop or select image
3. Click "Analyze Image"
4. View results

### Update Profile
1. Click "Profile" in sidebar
2. Update information
3. Click "Save Profile"

## ✅ Features Checklist

- [x] User signup with Supabase
- [x] User login with Supabase
- [x] Session management
- [x] Protected routes
- [x] Dashboard with image upload
- [x] Drag & drop functionality
- [x] File validation (JPG, PNG, WebP, 10MB max)
- [x] Image preview
- [x] Profile management
- [x] Logout functionality
- [x] Backend API integration
- [ ] ML model integration (ready for your model)

## 🔮 Next Steps

1. **Test the application**
   - Create account
   - Upload images
   - Update profile

2. **Integrate your ML model**
   - Update `/api/predict` endpoint
   - Process images through model
   - Return real predictions

3. **Deploy to production**
   - Frontend: Vercel/Netlify
   - Backend: Heroku/Railway
   - Database: Already on Supabase!

## 🎯 Why Supabase?

### Advantages
✅ No local database installation
✅ Built-in authentication
✅ Hosted PostgreSQL database
✅ Real-time capabilities
✅ Row Level Security
✅ Free tier available
✅ Easy to scale
✅ Automatic backups

### vs MongoDB
| Feature | MongoDB | Supabase |
|---------|---------|----------|
| Setup | Local install | Cloud-based |
| Auth | Manual JWT | Built-in |
| Database | Self-hosted | Managed |
| Real-time | Need Socket.io | Built-in |
| Security | Manual | RLS policies |

## 🔒 Security

- ✅ Password hashing (automatic)
- ✅ JWT tokens (managed by Supabase)
- ✅ Row Level Security (RLS)
- ✅ Protected API endpoints
- ✅ Session-based authentication
- ✅ Secure token storage

## 🐛 Troubleshooting

### "Invalid API key"
- Check .env files
- Verify keys from Supabase dashboard
- Restart servers

### "relation 'profiles' does not exist"
- Run SQL query in Supabase SQL Editor
- See SUPABASE_SETUP.md

### Can't login after signup
- Disable email confirmation in Supabase
- Authentication → Providers → Email
- Turn OFF "Confirm email"

## 📞 Support

- **Supabase Docs**: https://supabase.com/docs
- **Supabase Discord**: https://discord.supabase.com
- **Project Docs**: See documentation files above

## 🎊 Success Indicators

✅ Backend starts: "Using Supabase authentication"
✅ Frontend loads without errors
✅ Can create account
✅ User appears in Supabase dashboard
✅ Can login
✅ Dashboard accessible
✅ Can upload images
✅ Can update profile
✅ Can logout

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel
```

### Backend (Railway)
```bash
cd backend
railway up
```

### Environment Variables
Set in deployment platform:
- Frontend: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
- Backend: SUPABASE_URL, SUPABASE_SERVICE_KEY

## 📝 License

Educational project for crop disease detection.

## 👨‍💻 Author

Built with ❤️ using React, Express, and Supabase

---

**Ready to detect plant diseases? Start with [SUPABASE_QUICKSTART.md](SUPABASE_QUICKSTART.md)! 🌱**
