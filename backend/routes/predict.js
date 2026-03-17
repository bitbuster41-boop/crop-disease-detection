const express = require("express")
const router = express.Router()
const multer = require("multer")
const { spawn } = require("child_process")

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname)
  }
})

const upload = multer({ storage })

router.post("/predict", upload.single("image"), (req, res) => {

  const imagePath = req.file.path

  const python = spawn("python", ["../ai-model/predict.py", imagePath])

  python.stdout.on("data", (data) => {
    res.json({ result: data.toString() })
  })

  python.stderr.on("data", (data) => {
    console.error(data.toString())
  })

})

module.exports = router