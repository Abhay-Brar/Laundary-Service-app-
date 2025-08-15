import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';

export default function App() {
  const [tab, setTab] = useState('orders');
  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', padding: 16 }}>
      <h1>Laundry Service App</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setTab('orders')} disabled={tab==='orders'}>Orders</button>
        <button onClick={() => setTab('customers')} disabled={tab==='customers'}>Customers (CRM)</button>
      </div>
      {tab === 'orders' ? <Dashboard /> : <Customers />}
    </div>
  );
}
