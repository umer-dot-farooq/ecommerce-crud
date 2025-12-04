const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory "database"
let products = [
  { id: 1, name: 'Sample Product', price: 100, description: 'Just a demo item' }
];
let nextId = 2;

// READ ALL
app.get('/api/products', (req, res) => {
  console.log('GET /api/products');
  res.json(products);
});

// READ ONE
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  console.log('GET /api/products/:id', id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// CREATE
app.post('/api/products', (req, res) => {
  const { name, price, description } = req.body;
  console.log('POST /api/products body =', req.body);

  if (!name || price == null) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
    description: description || ''
  };

  products.push(newProduct);
  console.log('Created product:', newProduct);
  res.status(201).json(newProduct);
});

// UPDATE
app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, price, description } = req.body;
  console.log('PUT /api/products/:id', id, 'body =', req.body);

  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products[index] = {
    ...products[index],
    name: name ?? products[index].name,
    price: price ?? products[index].price,
    description: description ?? products[index].description
  };

  console.log('Updated product:', products[index]);
  res.json(products[index]);
});

// DELETE
app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  console.log('DELETE /api/products/:id', id);

  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const deleted = products[index];
  products = products.filter(p => p.id !== id);

  console.log('Deleted product:', deleted);
  res.json({ message: 'Product deleted', product: deleted });
});

// Health check
app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
