const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({
    message: 'سلام! API شما آنلاین است ✅',
    timestamp: new Date(),
    version: '1.0.0'
  });
});

app.get('/api/products', (req, res) => {
  const products = [
    { id: 1, name: 'محصول 1', price: 50000, category: 'الکترونیک' },
    { id: 2, name: 'محصول 2', price: 75000, category: 'پوشاک' },
    { id: 3, name: 'محصول 3', price: 100000, category: 'کتاب' }
  ];
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const products = [
    { id: 1, name: 'محصول 1', price: 50000, category: 'الکترونیک' },
    { id: 2, name: 'محصول 2', price: 75000, category: 'پوشاک' },
    { id: 3, name: 'محصول 3', price: 100000, category: 'کتاب' }
  ];
  const product = products.find(p => p.id == id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'محصول پیدا نشد' });
  }
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'تمام فیلدها الزامی است' });
  }
  res.json({
    success: true,
    message: 'پیام شما دریافت شد!',
    data: { name, email, message, timestamp: new Date() }
  });
});

app.get('/api/stats', (req, res) => {
  res.json({
    totalVisitors: 1250,
    totalProducts: 3,
    activeUsers: 42,
    uptime: '99.9%'
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'این Endpoint وجود ندارد' });
});

app.listen(PORT, () => {
  console.log(`🚀 سرور شما روی پورت ${PORT} فعال است`);
  console.log(`📡 http://localhost:${PORT}`);
});
