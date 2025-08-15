const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const orderRoutes = require('./routes/orders');
const customerRoutes = require('./routes/customers');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/laundry', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use('/api/orders', orderRoutes);
app.use('/api/customers', customerRoutes);

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));