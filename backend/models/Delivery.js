const mongoose = require('mongoose');

const deliverySchema = mongoose.Schema({
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    scheduledDate: { type: Date },
    status: { type: String, enum: ['Scheduled', 'In Transit', 'Delivered'], default: 'Scheduled' },
    proofOfDelivery: {
        signature: String, // path to image or data string
        photo: String,
        code: String
    }
}, {
    timestamps: true
});

const Delivery = mongoose.model('Delivery', deliverySchema);
module.exports = Delivery;
