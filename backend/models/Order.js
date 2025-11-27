const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    reference: { type: String, unique: true, required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    quote: { type: mongoose.Schema.Types.ObjectId, ref: 'Quote' },
    productType: { type: String, required: true },
    quantity: { type: Number, required: true },
    format: { type: String },
    status: {
        type: String,
        enum: ['Pending', 'Validated', 'In Production', 'Quality Control', 'Ready', 'Delivered'],
        default: 'Pending'
    },
    priority: { type: String, enum: ['Normal', 'High', 'Urgent'], default: 'Normal' },
    deadline: { type: Date },
    files: [{
        name: String,
        path: String,
        version: Number
    }]
}, {
    timestamps: true
});

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
