const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db.js');

const userRoutes = require('./routes/userRoutes.js');
const clientRoutes = require('./routes/clientRoutes.js');
const orderRoutes = require('./routes/orderRoutes.js');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/quotes', require('./routes/quoteRoutes.js'));
app.use('/api/tasks', require('./routes/taskRoutes.js'));
app.use('/api/stock', require('./routes/stockRoutes.js'));
app.use('/api/deliveries', require('./routes/deliveryRoutes.js'));
app.use('/api/upload', require('./routes/uploadRoutes.js'));

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
