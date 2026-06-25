const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 1. CREATE UPLOADS FOLDER IF IT DOESN'T EXIST
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// 2. CONFIGURE PUBLIC ACCESS
// This line is crucial: it lets anyone view images via http://localhost:5000/uploads/filename.jpg
app.use('/uploads', express.static(uploadDir));

// 3. STORAGE CONFIGURATION
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Gives every file a unique timestamp name to avoid overwriting
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'cat-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 } // Limit: 5MB per photo
});

// 4. THE UPLOAD ROUTE
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image provided' });
  }

  // This is the URL we will save to Firebase Firestore
  const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
  
  console.log("✅ File Saved:", req.file.filename);
  res.json({ imageUrl });
});

// 5. START SERVER
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`
  🚀 Catify Backend Live!
  📡 URL: http://localhost:${PORT}
  📂 Images: http://localhost:${PORT}/uploads
  `);
});