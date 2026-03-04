const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Mock Data
const products = [
    { id: '101', name: 'Wireless Headphones', price: '$99.99', description: 'High quality noise-canceling wireless headphones with 20 hours of battery life.', image: '🎧' },
    { id: '102', name: 'Smart Watch', price: '$199.99', description: 'Track your fitness, heart rate, and notifications.', image: '⌚' },
    { id: '103', name: 'Mechanical Keyboard', price: '$129.99', description: 'Tactile mechanical keyboard with RGB backlighting.', image: '⌨️' },
    { id: '104', name: '4K Monitor', price: '$299.99', description: 'Crystal clear 4K UHD resolution monitor.', image: '🖥️' },
    { id: '105', name: 'Gaming Mouse', price: '$79.99', description: 'Ultra-lightweight gaming mouse with 25k DPI.', image: '🖱️' },
    { id: '106', name: 'Pro Camera', price: '$899.99', description: 'Mirrorless camera with 4K video capabilities.', image: '📷' },
];

const users = [
    { id: '1', email: 'user@example.com', password: 'password123', name: 'John Doe' }
];

// Endpoints
app.get('/api/products', (req, res) => {
    res.json({
        data: products,
        message: "Products fetched successfully",
        status: 200
    });
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (product) {
        res.json({ data: product, status: 200 });
    } else {
        res.status(404).json({ message: "Product not found", status: 404 });
    }
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    // Allow 'testuser' as a shortcut for the mock user
    const user = users.find(u => (u.email === email || email === 'testuser') && u.password === password);

    if (user) {
        res.json({
            data: { id: user.id, email: user.email, name: user.name, token: "mock-jwt-token" },
            message: "Login successful",
            status: 200
        });
    } else {
        res.status(401).json({ message: "Invalid credentials", status: 401 });
    }
});

app.post('/api/orders', (req, res) => {
    const { items, total } = req.body;
    res.json({
        data: { orderId: `ORD-${Math.floor(Math.random() * 1000000)}`, items, total },
        message: "Order placed successfully",
        status: 200
    });
});

app.get('/', (req, res) => {
    res.json({
        data: {
            message: "Hello from Monorepo API! 🚀",
            version: "1.1.0"
        },
        message: "Success",
        status: 200
    });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`API listening at http://0.0.0.0:${port} (Accessible at http://192.168.1.105:${port})`);
});
