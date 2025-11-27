const mongoose = require('mongoose');

const clientSchema = mongoose.Schema({
    name: { type: String, required: true },
    contactPerson: { type: String },
    email: { type: String, required: true },
    phone: { type: String },
    address: { type: String },
    category: { type: String, enum: ['VIP', 'Regular', 'New'], default: 'New' },
    machineSettings: [{
        machineType: String,
        iccProfile: String,
        inkDensity: String,
        lineature: String,
        specialInstructions: String
    }]
}, {
    timestamps: true
});

const Client = mongoose.model('Client', clientSchema);
module.exports = Client;
