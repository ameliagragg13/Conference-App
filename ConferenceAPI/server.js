const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 3001;
const SECRET = 'this-is-a-placeholder-in-production-do-better';

// mock user accounts
const USERS = [
  { email: "admin@example.com", username: "admin", password: "testing123", isAdmin: true },
  { email: "user@example.com", username: "user", password: "testing123", isAdmin: false }
];

// The room list
const ROOMS = ["Main Hall", "Conf A", "Conf B", "Conf C", "Conf D"];

// the category list
const CATEGORIES = [
    "Software Development",
    "Cyber Security", 
    "Data Science",
    "Leadership",
    "Other"
];

let SESSIONS = [
    {
        id: 1,
        title: "Modern React Patterns",
        room: "Main Hall",
        time: "09:00",
        category: "Software Development",
        description: "Explore the latest patterns and best practices in React development, including hooks, context, and component composition."
    },
    {
        id: 2,
        title: "Zero Trust Security",
        room: "Conf A",
        time: "10:30",
        category: "Cyber Security",
        description: "Understanding the principles and implementation of zero trust architecture in modern applications."
    },
    {
        id: 3,
        title: "Machine Learning Pipeline Design",
        room: "Conf B",
        time: "13:00",
        category: "Data Science",
        description: "Best practices for designing and implementing production-ready ML pipelines."
    }
];

// Middleware
app.use(cors());
app.use(express.json());

// Auth middleware
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// Admin-only middleware
const requireAdmin = (req, res, next) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// Login endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = USERS.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  
  // Create token with user data (excluding password)
  const token = jwt.sign(
    { 
      email: user.email, 
      username: user.username, 
      isAdmin: user.isAdmin 
    }, 
    SECRET, 
    { expiresIn: '24h' }
  );
  
  res.json({ 
    token, 
    user: {
      email: user.email,
      username: user.username,
      isAdmin: user.isAdmin
    }
  });
});

// Get current user info
app.get('/api/me', verifyToken, (req, res) => {
  res.json({ user: req.user });
});

// ===== PUBLIC ROUTES =====

// Get all rooms
app.get('/api/rooms', (req, res) => {
  res.json(ROOMS);
});

// Get all categories
app.get('/api/categories', (req, res) => {
  res.json(CATEGORIES);
});

// Get all sessions
app.get('/api/sessions', (req, res) => {
  res.json(SESSIONS);
});

// Get single session by id
app.get('/api/sessions/:id', (req, res) => {
  const session = SESSIONS.find(s => s.id === parseInt(req.params.id));
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  res.json(session);
});

// ===== ADMIN-ONLY ROUTES =====

// Create new session
app.post('/api/sessions', verifyToken, requireAdmin, (req, res) => {
  const { title, room, time, category, description } = req.body;
  
  if (!title || !room || !time || !category) {
    return res.status(400).json({ error: 'Missing one or more required fields: title, room, time, category' });
  }
  
  const newSession = {
    id: Math.max(...SESSIONS.map(s => s.id), 0) + 1,
    title,
    room,
    time,
    category,
    description: description || ''
  };
  
  SESSIONS.push(newSession);
  res.status(201).json(newSession);
});

// Update existing session
app.put('/api/sessions/:id', verifyToken, requireAdmin, (req, res) => {
  const sessionId = parseInt(req.params.id);
  const sessionIndex = SESSIONS.findIndex(s => s.id === sessionId);
  
  if (sessionIndex === -1) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  const { title, room, time, category, description } = req.body;
  
  SESSIONS[sessionIndex] = {
    ...SESSIONS[sessionIndex],
    ...(title && { title }),
    ...(room && { room }),
    ...(time && { time }),
    ...(category && { category }),
    ...(description !== undefined && { description })
  };
  
  res.json(SESSIONS[sessionIndex]);
});

// Delete session
app.delete('/api/sessions/:id', verifyToken, requireAdmin, (req, res) => {
  const sessionId = parseInt(req.params.id);
  const sessionIndex = SESSIONS.findIndex(s => s.id === sessionId);
  
  if (sessionIndex === -1) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  const deletedSession = SESSIONS.splice(sessionIndex, 1)[0];
  res.json({ message: 'Session deleted', session: deletedSession });
});

// start server
app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
  console.log('\nTest credentials:');
  console.log('Admin: admin@example.com / testing123');
  console.log('User:  user@example.com / testing123');
});