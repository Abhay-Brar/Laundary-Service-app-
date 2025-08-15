const Customer = require('../models/customerModel');
const Order = require('../models/orderModel');

exports.createCustomer = async (req, res) => {
  try {
    const c = await Customer.create(req.body);
    res.json(c);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.getCustomerDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const customer = await Customer.findById(id);
    if (!customer) return res.status(404).json({ error: 'Not found' });
    const orders = await Order.find({ customerId: id }).sort({ createdAt: -1 });
    res.json({ customer, orders });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
