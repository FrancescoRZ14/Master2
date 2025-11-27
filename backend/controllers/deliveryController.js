const Delivery = require('../models/Delivery.js');

const getDeliveries = async (req, res) => {
    try {
        const deliveries = await Delivery.find({}).populate('order', 'reference');
        res.json(deliveries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createDelivery = async (req, res) => {
    try {
        const delivery = await Delivery.create(req.body);
        res.status(201).json(delivery);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getDeliveries, createDelivery };
