require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { db, initDb } = require('./db');
const authMiddleware = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

app.use(cors());
app.use(express.json());

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long' });
  }

  const existingUser = await db('users').where({ email }).first();
  if (existingUser) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  const password_hash = await bcrypt.hash(password, 10);
  const [userId] = await db('users').insert({ name, email, password_hash });
  const token = jwt.sign({ id: userId, name, email }, JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({ token, user: { id: userId, name, email } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await db('users').where({ email }).first();
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const validPassword = await bcrypt.compare(password, user.password_hash);
  if (!validPassword) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.get('/api/templates', async (req, res) => {
  const templates = await db('templates').select('*');
  res.json({ templates });
});

app.get('/api/templates/:id', async (req, res) => {
  const template = await db('templates').where({ id: req.params.id }).first();
  if (!template) {
    return res.status(404).json({ message: 'Template not found' });
  }
  res.json({ template });
});

app.post('/api/favorites/:templateId', authMiddleware, async (req, res) => {
  const templateId = Number(req.params.templateId);
  const userId = req.user.id;

  const template = await db('templates').where({ id: templateId }).first();
  if (!template) {
    return res.status(404).json({ message: 'Template not found' });
  }

  try {
    await db('favorites').insert({ user_id: userId, template_id: templateId });
    res.status(201).json({ message: 'Template added to favorites' });
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(409).json({ message: 'Template already favorited' });
    }
    console.error(error);
    res.status(500).json({ message: 'Could not add favorite' });
  }
});

app.get('/api/favorites', authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const favorites = await db('favorites')
    .join('templates', 'favorites.template_id', 'templates.id')
    .where('favorites.user_id', userId)
    .select('templates.*');
  res.json({ favorites });
});

app.get('/api/favorites/check/:templateId', authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const templateId = Number(req.params.templateId);
  const favorite = await db('favorites').where({ user_id: userId, template_id: templateId }).first();
  res.json({ favorited: !!favorite });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

async function start() {
  await initDb();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error('Failed to start server:', error);
});
