import React, { useState } from 'react';
import axios from 'axios';

const OrderForm = ({ onOrderCreated }) => {
  const [customerName, setCustomerName] = useState('');
  const [serviceType, setServiceType] = useState('Wash');
  const [price, setPrice] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/orders', { customerName, serviceType, price });
    setCustomerName('');
    setServiceType('Wash');
    setPrice('');
    onOrderCreated();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input placeholder="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} required />
      <select value={serviceType} onChange={e => setServiceType(e.target.value)}>
        <option>Wash</option>
        <option>Iron</option>
        <option>Dry-clean</option>
      </select>
      <input placeholder="Price (₹)" value={price} onChange={e => setPrice(e.target.value)} type="number" min="0" required />
      <button type="submit">Create Order</button>
    </form>
  );
};

export default OrderForm;
