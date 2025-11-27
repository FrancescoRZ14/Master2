const mongoose = require('mongoose');

const stockSchema = mongoose.Schema({
    name: { type: String, required: true },
    quantity: { type: Number, required: true, default: 0 },
    unit: { type: String, required: true }, // e.g., kg, sheets, liters
    minThreshold: { type: Number, default: 10 },
    location: { type: String },
    supplier: { type: String }
}, {
    timestamps: true
});

const Stock = mongoose.model('Stock', stockSchema);
module.exports = Stock;
