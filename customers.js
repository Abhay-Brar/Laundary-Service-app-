const express = require('express');
const { createCustomer, getCustomers, getCustomerDetails } = require('../controllers/customerController');

const router = express.Router();

router.post('/', createCustomer);
router.get('/', getCustomers);
router.get('/:id', getCustomerDetails);

module.exports = router;
