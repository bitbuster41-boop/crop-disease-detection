# Crop Disease Detection - Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Open `.env` file
   - Update `MONGO_URI` with your MongoDB connection string
   - Update `JWT_SECRET` with a secure random string

4. Start the backend server:
```bash
node server.js
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Features Implemented

### Authentication System
- ✅ User signup with email and password
- ✅ User login with email and password
- ✅ JWT-based authentication
- ✅ Protected routes (Dashboard and Profile)
- ✅ Automatic redirect to login if not authenticated

### Dashboard
- ✅ Sidebar navigation (Dashboard, Profile)
- ✅ Plant Disease Detection section
- ✅ Image upload with drag & drop
- ✅ File validation (JPG, PNG, WebP, max 10MB)
- ✅ Upload options: From Device / From Saved
- ✅ Analysis Result section
- ✅ Logout functionality

### Profile Page
- ✅ View and edit user profile
- ✅ Fields: First Name, Last Name, Phone, Email
- ✅ Save profile changes to database
- ✅ Sidebar navigation

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Disease Detection (Ready for model integration)
- `POST /api/predict` - Upload image for disease detection (protected)

## Next Steps

1. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Start MongoDB** (if using local instance)

3. **Run the backend server:**
   ```bash
   node server.js
   ```

4. **In a new terminal, run the frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

5. **Test the application:**
   - Visit `http://localhost:5173`
   - Create an account via Signup
   - Login with your credentials
   - Access the Dashboard
   - Update your Profile

## Model Integration (Future)

The backend is ready for model integration. The `/api/predict` endpoint is set up to:
- Accept image uploads
- Process them through your trained model
- Return disease detection results

You can connect your trained model by modifying the `/api/predict` route in `backend/server.js`.
