const Stock = require('../models/Stock.js');

const getStock = async (req, res) => {
    try {
        const stock = await Stock.find({});
        res.json(stock);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateStock = async (req, res) => {
    const { id } = req.params;
    const { quantity } = req.body; // Add or subtract quantity

    try {
        const item = await Stock.findById(id);
        if (!item) return res.status(404).json({ message: 'Item not found' });

        item.quantity = quantity; // Direct set for simplicity, could be increment
        await item.save();
        res.json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const createStockItem = async (req, res) => {
    try {
        const item = await Stock.create(req.body);
        res.status(201).json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getStock, updateStock, createStockItem };
