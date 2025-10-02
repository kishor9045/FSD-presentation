const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// In-memory data (no DB)
let products = [
  {
    id: 'p1',
    title: 'Floral Summer Dress',
    price: 34.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521334884684-d80222895322',
    desc: 'Light, breathable and colourful summer dress.'
  },
  {
    id: 'p2',
    title: 'Modern Desk Lamp',
    price: 22.5,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
    desc: 'Adjustable desk lamp with warm LED.'
  },
  {
    id: 'p3',
    title: 'Wireless Headphones',
    price: 59.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439',
    desc: 'Noise-isolating wireless headphones with long battery life.'
  },
  {
    id: 'p4',
    title: 'Handmade Ceramic Mug',
    price: 14.0,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60',
    desc: 'Perfect mug for your morning coffee.'
  },
  {
    id: 'p5',
    title: 'Running Sneakers',
    price: 79.5,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60',
    desc: 'Comfortable running shoes for everyday use.'
  },
  {
    id: 'p6',
    title: 'Scented Candle Set',
    price: 19.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=60',
    desc: 'Relaxing scents in a stylish box.'
  },
  {
    id: 'p7',
    title: 'Classic Sunglasses',
    price: 29.99,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1517232115160-ff93364542dd?auto=format&fit=crop&w=800&q=60',
    desc: 'UV protection with a timeless look.'
  },
  {
    id: 'p8',
    title: 'Art Print Poster',
    price: 12.5,
    category: 'art',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=60',
    desc: 'Colorful poster to brighten any wall.'
  },
  {
    id: 'p1',
    title: 'Floral Summer Dress',
    price: 34.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521334884684-d80222895322',
    desc: 'Light, breathable and colourful summer dress.'
  },
  {
    id: 'p2',
    title: 'Modern Desk Lamp',
    price: 22.5,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
    desc: 'Adjustable desk lamp with warm LED.'
  },
  {
    id: 'p3',
    title: 'Wireless Headphones',
    price: 59.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439',
    desc: 'Noise-isolating wireless headphones with long battery life.'
  },
  {
    id: 'p4',
    title: 'Handmade Ceramic Mug',
    price: 14.0,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60',
    desc: 'Perfect mug for your morning coffee.'
  },
  {
    id: 'p5',
    title: 'Running Sneakers',
    price: 79.5,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60',
    desc: 'Comfortable running shoes for everyday use.'
  },
  {
    id: 'p6',
    title: 'Scented Candle Set',
    price: 19.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=60',
    desc: 'Relaxing scents in a stylish box.'
  },
  {
    id: 'p7',
    title: 'Classic Sunglasses',
    price: 29.99,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1517232115160-ff93364542dd?auto=format&fit=crop&w=800&q=60',
    desc: 'UV protection with a timeless look.'
  },
  {
    id: 'p8',
    title: 'Art Print Poster',
    price: 12.5,
    category: 'art',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=60',
    desc: 'Colorful poster to brighten any wall.'
  },
  {
    id: 'p4',
    title: 'Handmade Ceramic Mug',
    price: 14.0,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60',
    desc: 'Perfect mug for your morning coffee.'
  },
  {
    id: 'p5',
    title: 'Running Sneakers',
    price: 79.5,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60',
    desc: 'Comfortable running shoes for everyday use.'
  },
  {
    id: 'p6',
    title: 'Scented Candle Set',
    price: 19.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=60',
    desc: 'Relaxing scents in a stylish box.'
  },
  {
    id: 'p7',
    title: 'Classic Sunglasses',
    price: 29.99,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1517232115160-ff93364542dd?auto=format&fit=crop&w=800&q=60',
    desc: 'UV protection with a timeless look.'
  },
  {
    id: 'p8',
    title: 'Art Print Poster',
    price: 12.5,
    category: 'art',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=60',
    desc: 'Colorful poster to brighten any wall.'
  }
];

// Very basic in-memory "users" for login/signup demo
let users = [];

// Endpoints
app.get('/api/products', (req, res) => {
  const q = req.query.q || '';
  const category = req.query.category || '';
  let result = products;
  if (category) result = result.filter(p => p.category === category);
  if (q) result = result.filter(p => p.title.toLowerCase().includes(q.toLowerCase()));
  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

// Auth (in-memory, not secure) - signup
app.post('/api/auth/signup', (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'user exists' });
  const user = { id: `u${users.length+1}`, email, password, name: name || '' };
  users.push(user);
  res.json({ message: 'ok', user: { id: user.id, email: user.email, name: user.name } });
});

// login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const u = users.find(x => x.email === email && x.password === password);
  if (!u) return res.status(401).json({ error: 'invalid credentials' });
  res.json({ token: 'demo-token-' + u.id, user: { id: u.id, email: u.email, name: u.name } });
});

// Mock checkout endpoint — simulates payment and clears the cart client-side
app.post('/api/checkout', (req, res) => {
  const { items, total } = req.body;
  // Very basic validation
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'cart empty' });
  // Simulate processing delay
  setTimeout(() => {
    res.json({ success: true, message: 'Payment processed (simulated). Thank you!', orderId: 'ORD-' + Date.now() });
  }, 800);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
