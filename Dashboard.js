import React, { useEffect, useState } from 'react';
import axios from 'axios';
import OrderForm from '../components/OrderForm';

const Dashboard = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await axios.get('http://localhost:5000/api/orders');
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <OrderForm onOrderCreated={fetchOrders} />
      <h2>Orders</h2>
      <ul>
        {orders.map(o => (
          <li key={o._id}>{o.customerName} - {o.serviceType} - {o.status}</li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;