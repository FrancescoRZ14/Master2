const Client = require('../models/Client.js');

const getClients = async (req, res) => {
    try {
        const clients = await Client.find({});
        res.json(clients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createClient = async (req, res) => {
    const { name, email } = req.body;
    try {
        const clientExists = await Client.findOne({ email });
        if (clientExists) return res.status(400).json({ message: 'Client already exists' });

        const client = await Client.create(req.body);
        res.status(201).json(client);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getClients, createClient };
