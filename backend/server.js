const express = require("express")
const { spawn } = require("child_process")
const multer = require("multer")
const cors = require("cors")
require("dotenv").config()

const supabase = require("./config/supabase")

const app = express()

app.use(cors())
app.use(express.json())

const storage = multer.diskStorage({
 destination: "uploads/",
 filename: (req,file,cb)=>{
   cb(null,Date.now()+"-"+file.originalname)
 }
})

const upload = multer({storage})

// Middleware to verify Supabase token
const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({ message: "Invalid token" });
    }
    
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Authentication failed" });
  }
};

// Test route
app.get("/",(req,res)=>{
 res.send("Backend running with Supabase")
})

// Auth routes
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    res.status(201).json({ user: data.user, session: data.session });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    res.json({ user: data.user, session: data.session });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get user profile
app.get("/api/auth/profile", authMiddleware, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user.id)
      .single();

    if (error && error.code !== 'PGRST116') {
      return res.status(500).json({ message: error.message });
    }

    res.json({
      id: req.user.id,
      email: req.user.email,
      firstName: data?.first_name || '',
      lastName: data?.last_name || '',
      phone: data?.phone || ''
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update user profile
app.put("/api/auth/profile", authMiddleware, async (req, res) => {
  try {
    const { firstName, lastName, phone } = req.body;

    const { data, error } = await supabase
      .from('profiles')
      .upsert({
        id: req.user.id,
        first_name: firstName,
        last_name: lastName,
        phone: phone,
        updated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      return res.status(500).json({ message: error.message });
    }

    res.json({
      id: req.user.id,
      email: req.user.email,
      firstName: data.first_name,
      lastName: data.last_name,
      phone: data.phone
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Image upload route (protected)
app.post("/api/predict", authMiddleware, upload.single("image"), (req, res) => {

  try {

    const imagePath = req.file.path

    const python = spawn("python", ["../ai-model/predict.py", imagePath])

    python.stdout.on("data", (data) => {

      const result = data.toString().trim()

      res.json({
        disease: result,
        confidence: "Predicted by AI model"
      })

    })

    python.stderr.on("data", (data) => {
      console.error("Python error:", data.toString())
    })

  } catch (error) {
    res.status(500).json({ message: "Prediction failed" })
  }

})

const PORT = process.env.PORT || 5000
app.listen(PORT,()=>{
 console.log(`Server running on port ${PORT}`)
 console.log("Using Supabase authentication")
})