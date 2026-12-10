const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'data', 'db.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper to read/write local JSON database
function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [], posts: [], messages: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// Get all posts
app.get('/api/posts', (req, res) => {
  const db = readDB();
  res.json(db.posts.slice().reverse());
});

// Create a new post
app.post('/api/posts', (req, res) => {
  const { author, caption, imageUrl } = req.body;
  if (!author || !caption) {
    return res.status(400).json({ error: 'Author and caption are required.' });
  }

  const db = readDB();
  const newPost = {
    id: Date.now().toString(),
    author,
    caption,
    imageUrl: imageUrl || '',
    createdAt: new Date().toISOString()
  };

  db.posts.push(newPost);
  writeDB(db);
  res.status(201).json(newPost);
});

app.listen(PORT, () => {
  console.log(`VibeRoom running at http://localhost:${PORT}`);
});