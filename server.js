const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// MongoDB Connection String
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/foodDeliveryDB';
mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully.'))
    .catch(err => console.error('MongoDB connection error:', err));

// Order Module Routes
app.get('/', (req, res) => {
    res.send('Welcome to the Online Food Delivery API! AZHAR IQBAL');
});

app.post('/api/orders', (req, res) => {
    const { items, totalAmount } = req.body;
    res.status(201).json({
        message: 'Order module working! Order placed successfully.',
        order: { items, totalAmount, status: 'Pending' }
     });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});