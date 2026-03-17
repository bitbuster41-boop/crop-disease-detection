# System Flow Diagram

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER JOURNEY                             │
└─────────────────────────────────────────────────────────────────┘

1. SIGNUP FLOW
   ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  Signup  │ ───> │ Backend  │ ───> │ MongoDB  │ ───> │Dashboard │
   │   Page   │      │   API    │      │  Saves   │      │Redirect  │
   └──────────┘      └──────────┘      └──────────┘      └──────────┘
        │                  │                  │                 │
        │ email/password   │ hash password    │ create user     │ with token
        └──────────────────┴──────────────────┴─────────────────┘

2. LOGIN FLOW
   ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  Login   │ ───> │ Backend  │ ───> │ MongoDB  │ ───> │Dashboard │
   │   Page   │      │   API    │      │ Verify   │      │Redirect  │
   └──────────┘      └──────────┘      └──────────┘      └──────────┘
        │                  │                  │                 │
        │ email/password   │ compare hash     │ return token    │ store token
        └──────────────────┴──────────────────┴─────────────────┘

3. PROTECTED ROUTE ACCESS
   ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
   │Dashboard │ ───> │Protected │ ───> │  Check   │ ───> │  Render  │
   │  /Profile│      │  Route   │      │  Token   │      │   Page   │
   └──────────┘      └──────────┘      └──────────┘      └──────────┘
        │                  │                  │                 │
        │ navigate         │ check localStorage│ valid?         │ show content
        └──────────────────┴──────────────────┴─────────────────┘
                                                 │
                                                 │ invalid/missing
                                                 ▼
                                           ┌──────────┐
                                           │ Redirect │
                                           │to Login  │
                                           └──────────┘

4. LOGOUT FLOW
   ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  Click   │ ───> │  Remove  │ ───> │ Redirect │
   │  Logout  │      │  Token   │      │to Login  │
   └──────────┘      └──────────┘      └──────────┘
```

## Dashboard Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    DASHBOARD COMPONENTS                          │
└─────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│                         DASHBOARD PAGE                          │
│                                                                 │
│  ┌──────────────┐  ┌──────────────────────────────────────┐  │
│  │   SIDEBAR    │  │         MAIN CONTENT                  │  │
│  │              │  │                                        │  │
│  │ 🌿 PlantGuard│  │  Plant Disease Detection              │  │
│  │              │  │  Upload an image to detect diseases   │  │
│  │ ► Dashboard  │  │                                        │  │
│  │   Profile    │  │  ┌─────────────────────────────────┐ │  │
│  │              │  │  │   Upload Plant Image            │ │  │
│  │              │  │  │                                  │ │  │
│  │              │  │  │  [From Device] [From Saved]     │ │  │
│  │              │  │  │                                  │ │  │
│  │              │  │  │  ┌─────────────────────────┐    │ │  │
│  │              │  │  │  │ Drag & drop image here  │    │ │  │
│  │              │  │  │  │  or click to browse     │    │ │  │
│  │              │  │  │  │                         │    │ │  │
│  │              │  │  │  │   [Select Image]        │    │ │  │
│  │              │  │  │  │                         │    │ │  │
│  │              │  │  │  │ JPG, PNG, WebP (10MB)   │    │ │  │
│  │              │  │  │  └─────────────────────────┘    │ │  │
│  │              │  │  └─────────────────────────────────┘ │  │
│  │              │  │                                        │  │
│  │              │  │  ┌─────────────────────────────────┐ │  │
│  │              │  │  │   Analysis Result               │ │  │
│  │              │  │  │                                  │ │  │
│  │              │  │  │  Upload an image to see results │ │  │
│  │              │  │  │                                  │ │  │
│  │  [Logout]    │  │  └─────────────────────────────────┘ │  │
│  └──────────────┘  └──────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

## Profile Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                       PROFILE PAGE                               │
└─────────────────────────────────────────────────────────────────┘

1. LOAD PROFILE
   ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  Open    │ ───> │  GET     │ ───> │ MongoDB  │ ───> │  Display │
   │ Profile  │      │ /profile │      │  Fetch   │      │   Data   │
   └──────────┘      └──────────┘      └──────────┘      └──────────┘
        │                  │                  │                 │
        │ with token       │ verify token     │ return user     │ populate form
        └──────────────────┴──────────────────┴─────────────────┘

2. UPDATE PROFILE
   ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  Edit    │ ───> │  PUT     │ ───> │ MongoDB  │ ───> │  Success │
   │  & Save  │      │ /profile │      │  Update  │      │ Message  │
   └──────────┘      └──────────┘      └──────────┘      └──────────┘
        │                  │                  │                 │
        │ new data         │ verify token     │ save changes    │ show feedback
        └──────────────────┴──────────────────┴─────────────────┘
```

## Image Upload Flow (Ready for Model)

```
┌─────────────────────────────────────────────────────────────────┐
│                    IMAGE UPLOAD & ANALYSIS                       │
└─────────────────────────────────────────────────────────────────┘

CURRENT IMPLEMENTATION:
   ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  Select  │ ───> │ Validate │ ───> │  Show    │
   │  Image   │      │File Type │      │ Preview  │
   └──────────┘      └──────────┘      └──────────┘
        │                  │                  │
        │ drag/click       │ JPG/PNG/WebP     │ display image
        │                  │ max 10MB         │
        └──────────────────┴──────────────────┘

FUTURE WITH MODEL:
   ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  Click   │ ───> │  Upload  │ ───> │   ML     │ ───> │  Show    │
   │ Analyze  │      │to Backend│      │  Model   │      │ Results  │
   └──────────┘      └──────────┘      └──────────┘      └──────────┘
        │                  │                  │                 │
        │ send image       │ /api/predict     │ process image   │ disease name
        │                  │ with token       │ return result   │ confidence %
        └──────────────────┴──────────────────┴─────────────────┘
```

## API Endpoints Map

```
Backend API (http://localhost:5000)
│
├── /api/auth/
│   ├── POST /signup          → Create new user
│   ├── POST /login           → Authenticate user
│   ├── GET  /profile         → Get user data (protected)
│   └── PUT  /profile         → Update user data (protected)
│
└── /api/
    └── POST /predict         → Disease detection (protected, ready for model)
```

## Frontend Routes Map

```
Frontend (http://localhost:5173)
│
├── /                         → Home page (public)
├── /login                    → Login page (public)
├── /signup                   → Signup page (public)
├── /dashboard                → Dashboard (protected)
└── /profile                  → Profile (protected)
```

## Component Hierarchy

```
App
├── BrowserRouter
│   ├── Navbar (always visible)
│   └── Routes
│       ├── Home
│       │   ├── Hero
│       │   ├── Features
│       │   ├── Mission
│       │   └── Contact
│       ├── Login
│       ├── Signup
│       ├── ProtectedRoute
│       │   └── Dashboard
│       │       └── Sidebar
│       └── ProtectedRoute
│           └── Profile
│               └── Sidebar
```
