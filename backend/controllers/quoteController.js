const Quote = require('../models/Quote.js');
const Order = require('../models/Order.js');

const getQuotes = async (req, res) => {
    try {
        const quotes = await Quote.find({}).populate('client', 'name email');
        res.json(quotes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createQuote = async (req, res) => {
    const { items, client } = req.body;
    // Simple calculation logic
    const totalAmount = items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);

    try {
        const quote = await Quote.create({
            ...req.body,
            totalAmount
        });
        res.status(201).json(quote);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const convertToOrder = async (req, res) => {
    try {
        const quote = await Quote.findById(req.params.id);
        if (!quote) return res.status(404).json({ message: 'Quote not found' });

        quote.status = 'Accepted';
        await quote.save();

        const order = await Order.create({
            reference: `ORD-${Date.now()}`, // Simple reference generation
            client: quote.client,
            quote: quote._id,
            productType: 'From Quote', // Should be derived from items
            quantity: 1, // Placeholder
            status: 'Pending'
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const generatePDF = async (req, res) => {
    // Placeholder for PDF generation logic (e.g., using pdfkit)
    // In a real app, you would stream the PDF back to the client
    const quote = await Quote.findById(req.params.id);
    if (!quote) return res.status(404).json({ message: 'Quote not found' });

    res.json({ message: 'PDF generation simulation: Success', url: `/downloads/quote-${quote._id}.pdf` });
};

module.exports = { getQuotes, createQuote, convertToOrder, generatePDF };
