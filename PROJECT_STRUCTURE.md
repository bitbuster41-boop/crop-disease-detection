# Project Structure

## Backend Structure

```
backend/
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   └── User.js              # User schema for MongoDB
├── routes/
│   └── auth.js              # Authentication routes (signup, login, profile)
├── uploads/                 # Directory for uploaded images
├── .env                     # Environment variables
├── package.json             # Backend dependencies
└── server.js                # Main server file
```

## Frontend Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Contact.jsx      # Contact section
│   │   ├── Features.jsx     # Features section
│   │   ├── Hero.jsx         # Hero section
│   │   ├── Mission.jsx      # Mission section
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── ProtectedRoute.jsx  # Route protection component
│   │   └── Sidebar.jsx      # Dashboard sidebar
│   ├── pages/
│   │   ├── Dashboard.jsx    # Main dashboard with disease detection
│   │   ├── Login.jsx        # Login page
│   │   ├── Profile.jsx      # User profile page
│   │   └── Signup.jsx       # Signup page
│   ├── App.jsx              # Main app with routing
│   └── main.jsx             # Entry point
└── package.json             # Frontend dependencies
```

## Key Files Explained

### Backend

**server.js**
- Express server setup
- MongoDB connection
- CORS configuration
- Routes registration
- File upload handling

**models/User.js**
- User schema with email, password, firstName, lastName, phone
- Timestamps for created/updated dates

**routes/auth.js**
- POST /api/auth/signup - User registration
- POST /api/auth/login - User authentication
- GET /api/auth/profile - Get user data
- PUT /api/auth/profile - Update user data

**middleware/auth.js**
- Verifies JWT token
- Protects routes from unauthorized access

### Frontend

**App.jsx**
- React Router setup
- Protected routes for Dashboard and Profile
- Public routes for Home, Login, Signup

**components/ProtectedRoute.jsx**
- Checks for authentication token
- Redirects to login if not authenticated

**components/Sidebar.jsx**
- Reusable sidebar for Dashboard and Profile
- Navigation links
- Logout functionality

**pages/Login.jsx & Signup.jsx**
- Form handling
- API integration
- Error handling
- Token storage

**pages/Dashboard.jsx**
- Image upload with drag & drop
- File validation
- Preview functionality
- Ready for model integration

**pages/Profile.jsx**
- Fetch user data
- Update profile information
- Form validation

## Data Flow

### Authentication Flow
1. User submits signup/login form
2. Frontend sends request to backend API
3. Backend validates credentials
4. Backend generates JWT token
5. Frontend stores token in localStorage
6. Token sent with all protected requests

### Protected Route Flow
1. User tries to access Dashboard/Profile
2. ProtectedRoute checks for token
3. If no token → redirect to Login
4. If token exists → render page
5. Page makes API call with token
6. Backend verifies token
7. Backend returns data

### Image Upload Flow (Ready for Model)
1. User selects/drops image
2. Frontend validates file type and size
3. Image preview shown
4. User clicks "Analyze"
5. Frontend sends image to /api/predict
6. Backend receives image
7. **[Future]** Backend processes with ML model
8. Backend returns disease prediction
9. Frontend displays results
