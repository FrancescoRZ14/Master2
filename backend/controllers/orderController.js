const Order = require('../models/Order.js');

const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('client', 'name email');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createOrder = async (req, res) => {
    try {
        // Auto-generate reference logic could go here
        const order = await Order.create(req.body);
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getOrders, createOrder };
