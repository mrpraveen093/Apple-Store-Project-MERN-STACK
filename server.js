import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/apple-store')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const orderSchema = new mongoose.Schema({
  product: { type: String, default: 'iPhone' },
  model: String,
  color: String,
  storage: String,
  quantity: Number,
  totalPrice: Number,
  timestamp: Date
});

const Order = mongoose.model('Order', orderSchema);

// Simple user schema for JWT demo
const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model('User', userSchema);

// JWT Authentication routes (example)
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  // Simple demo - in real app, hash passwords!
  const user = await User.findOne({ username, password });
  if (user) {
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    });
    res.json({ success: true, token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Orders are persisted directly to MongoDB via Mongoose.
// The local backend/orders.json file is not used by this server.
app.post('/api/orders', async (req, res) => {
  console.log('Received order:', req.body);
  try {
    const order = new Order(req.body);
    await order.save();
    console.log('Order saved to MongoDB:', order);
    res.json({ success: true, order });
  } catch (error) {
    console.error('Error saving order:', error);
    res.status(500).json({ error: error.message });
  }
});

// Protected route example (requires JWT token)
app.get('/api/orders/protected', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find().sort({ timestamp: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});