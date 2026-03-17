# Quick Reference Card

## 🚀 Start Commands

### Backend
```bash
cd backend
node server.js
```
**URL:** http://localhost:5000

### Frontend
```bash
cd frontend
npm run dev
```
**URL:** http://localhost:5173

### MongoDB (Local)
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

## 🔗 Important URLs

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:5173 | React application |
| Backend | http://localhost:5000 | Express API |
| MongoDB | mongodb://localhost:27017 | Local database |

## 📍 Frontend Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Home page |
| `/login` | Public | Login page |
| `/signup` | Public | Signup page |
| `/dashboard` | Protected | Main dashboard |
| `/profile` | Protected | User profile |

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Login user |
| GET | `/api/auth/profile` | Yes | Get profile |
| PUT | `/api/auth/profile` | Yes | Update profile |
| POST | `/api/predict` | Yes | Detect disease |

## 🔑 Environment Variables

### backend/.env
```env
MONGO_URI=mongodb://localhost:27017/crop-disease-db
JWT_SECRET=your_secret_key_here
PORT=5000
```

## 📦 Install Dependencies

### First Time Setup
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

## 🧪 Test User Flow

1. **Signup:** http://localhost:5173/signup
   - Email: test@example.com
   - Password: password123

2. **Login:** http://localhost:5173/login
   - Use same credentials

3. **Dashboard:** http://localhost:5173/dashboard
   - Upload plant image
   - View results

4. **Profile:** http://localhost:5173/profile
   - Update information
   - Save changes

5. **Logout:** Click logout button
   - Redirects to login

## 🛠️ Useful Commands

### MongoDB Shell
```bash
# Connect
mongosh

# Use database
use crop-disease-db

# View users
db.users.find().pretty()

# Count users
db.users.countDocuments()

# Delete user
db.users.deleteOne({ email: "test@example.com" })
```

### NPM Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Check for updates
npm outdated
```

### Git Commands (if using version control)
```bash
# Check status
git status

# Add files
git add .

# Commit
git commit -m "message"

# Push
git push origin main
```

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F
```

### MongoDB connection error
```bash
# Check if MongoDB is running
mongosh

# Restart MongoDB (Windows)
net stop MongoDB
net start MongoDB
```

### Frontend build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Token issues
```javascript
// Clear localStorage in browser console
localStorage.clear()
```

## 📊 Project Status

### ✅ Completed
- Authentication system
- User registration and login
- Protected routes
- Dashboard with upload
- Profile management
- MongoDB integration
- JWT authentication

### 🔄 Ready for Integration
- ML model connection
- Disease prediction
- Result display

### 🎯 Future Features
- Save analysis history
- Email notifications
- Password reset
- Admin panel

## 🔐 Default Credentials

**Note:** Create your own account via signup page

Example for testing:
- Email: test@example.com
- Password: password123

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 💾 Database Info

**Database Name:** crop-disease-db
**Collections:**
- users (user accounts)

## 🎨 UI Framework

**Tailwind CSS** - Utility-first CSS framework

Common classes used:
- `bg-green-500` - Green background
- `text-white` - White text
- `p-4` - Padding
- `rounded-lg` - Rounded corners
- `shadow` - Box shadow

## 📞 Support Resources

- [MongoDB Setup](MONGODB_SETUP.md)
- [Testing Guide](TESTING_GUIDE.md)
- [Full Documentation](README.md)

## ⚡ Quick Tips

1. **Always start MongoDB first**
2. **Then start backend**
3. **Finally start frontend**
4. **Check console for errors**
5. **Use MongoDB Compass to view data**
6. **Keep .env file secure**
7. **Don't commit .env to Git**

## 🎯 Common Tasks

### Add new user manually (MongoDB)
```javascript
db.users.insertOne({
  email: "user@example.com",
  password: "$2a$10$hashedpassword",
  firstName: "John",
  lastName: "Doe",
  phone: "1234567890",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

### Check if backend is running
```bash
curl http://localhost:5000
# Should return: "Backend running"
```

### Test API endpoint
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 📝 Notes

- JWT tokens expire after 7 days
- Maximum image size: 10MB
- Supported formats: JPG, PNG, WebP
- Password minimum length: 6 characters (recommended)

---

**Keep this card handy for quick reference! 📌**
