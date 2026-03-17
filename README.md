# 🌿 Crop Disease Detection System

A full-stack web application for detecting plant diseases using AI, with complete authentication and user management.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [API Reference](#api-reference)
- [Future Enhancements](#future-enhancements)

## ✨ Features

### Authentication System
- ✅ User registration with email and password
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcrypt
- ✅ Protected routes and API endpoints
- ✅ Automatic session management

### Dashboard
- ✅ Plant disease detection interface
- ✅ Image upload with drag & drop
- ✅ File validation (type and size)
- ✅ Real-time image preview
- ✅ Upload from device or saved images
- ✅ Analysis result display

### Profile Management
- ✅ View and edit user profile
- ✅ Update personal information
- ✅ Persistent data storage

### User Interface
- ✅ Responsive design
- ✅ Clean and modern UI with Tailwind CSS
- ✅ Intuitive navigation
- ✅ Loading states and error handling

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas account)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   cd "d:\ytl project\crop-disease-detection"
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment:**
   - Edit `backend/.env`
   - Set your MongoDB URI
   - Set a secure JWT secret

4. **Setup Frontend:**
   ```bash
   cd frontend
   npm install
   ```

5. **Start MongoDB:**
   - Local: Ensure MongoDB service is running
   - Atlas: Connection string in .env

6. **Run Backend:**
   ```bash
   cd backend
   node server.js
   ```
   Should see: "Server running on port 5000" and "MongoDB connected"

7. **Run Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```
   Visit: http://localhost:5173

## 📚 Documentation

Detailed documentation is available in the following files:

- **[SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)** - Complete setup guide
- **[MONGODB_SETUP.md](MONGODB_SETUP.md)** - MongoDB installation and configuration
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - How to test the application
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Code organization
- **[SYSTEM_FLOW.md](SYSTEM_FLOW.md)** - Visual flow diagrams
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - What's been built

## 📁 Project Structure

```
crop-disease-detection/
├── backend/
│   ├── middleware/
│   │   └── auth.js              # JWT authentication
│   ├── models/
│   │   └── User.js              # User schema
│   ├── routes/
│   │   └── auth.js              # Auth endpoints
│   ├── uploads/                 # Uploaded images
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── server.js                # Main server file
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── ai-model/                    # Your ML model (future integration)
```

## 🖼️ Screenshots

### Login Page
- Clean authentication interface
- Email and password fields
- Link to signup page

### Dashboard
- Sidebar navigation
- Plant disease detection section
- Image upload with drag & drop
- Analysis result display

### Profile Page
- User information form
- Edit and save functionality
- Success/error messages

## 🔌 API Reference

### Authentication Endpoints

#### Signup
```http
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: { "token": "jwt_token", "user": {...} }
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response: { "token": "jwt_token", "user": {...} }
```

#### Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer {token}

Response: { "email": "...", "firstName": "...", ... }
```

#### Update Profile (Protected)
```http
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "1234567890"
}

Response: { "email": "...", "firstName": "John", ... }
```

### Disease Detection Endpoint

#### Predict (Protected - Ready for Model)
```http
POST /api/predict
Authorization: Bearer {token}
Content-Type: multipart/form-data

image: [file]

Response: { "disease": "...", "confidence": "...", "treatment": "..." }
```

## 🔮 Future Enhancements

### Model Integration
- [ ] Connect trained ML model to `/api/predict` endpoint
- [ ] Process uploaded images through the model
- [ ] Return real disease predictions
- [ ] Display confidence scores and treatment recommendations

### Additional Features
- [ ] Save analysis history
- [ ] View saved images
- [ ] Export analysis reports
- [ ] Multi-language support
- [ ] Email notifications
- [ ] Password reset functionality
- [ ] Social media authentication
- [ ] Admin dashboard
- [ ] Analytics and statistics

### Performance
- [ ] Image compression before upload
- [ ] Caching for faster predictions
- [ ] Progressive Web App (PWA)
- [ ] Offline support

## 🧪 Testing

Run the complete test flow:

1. Create a new account
2. Login with credentials
3. Upload a plant image
4. View analysis results
5. Update your profile
6. Logout and verify protection

See [TESTING_GUIDE.md](TESTING_GUIDE.md) for detailed testing instructions.

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT tokens for secure authentication
- Protected API routes
- Input validation
- File type and size validation
- CORS configuration

## 🤝 Contributing

This is a personal project, but suggestions are welcome!

## 📝 License

This project is for educational purposes.

## 👨‍💻 Author

Built with ❤️ for crop disease detection

## 🆘 Support

If you encounter any issues:

1. Check [MONGODB_SETUP.md](MONGODB_SETUP.md) for database issues
2. Review [TESTING_GUIDE.md](TESTING_GUIDE.md) for troubleshooting
3. Verify all dependencies are installed
4. Check console for error messages

## 🎯 Next Steps

1. **Install dependencies** (if not done):
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Setup MongoDB** - See [MONGODB_SETUP.md](MONGODB_SETUP.md)

3. **Configure .env** - Update with your settings

4. **Start the application** - Follow Quick Start guide

5. **Test everything** - Use [TESTING_GUIDE.md](TESTING_GUIDE.md)

6. **Integrate your model** - When ready, connect your trained model to the predict endpoint

---

**Ready to detect plant diseases? Let's get started! 🌱**
