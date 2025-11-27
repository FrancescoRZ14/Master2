const mongoose = require('mongoose');

const quoteSchema = mongoose.Schema({
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    items: [{
        description: String,
        quantity: Number,
        unitPrice: Number,
        total: Number
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['Draft', 'Sent', 'Accepted', 'Rejected'], default: 'Draft' },
    version: { type: Number, default: 1 },
    validUntil: { type: Date }
}, {
    timestamps: true
});

const Quote = mongoose.model('Quote', quoteSchema);
module.exports = Quote;
