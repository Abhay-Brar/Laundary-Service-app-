import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  async function load() {
    const { data } = await axios.get(`${API}/api/customers`);
    setCustomers(data);
  }
  useEffect(() => { load(); }, []);

  async function createCustomer(e) {
    e.preventDefault();
    await axios.post(`${API}/api/customers`, form);
    setForm({ name: '', email: '', phone: '' });
    load();
  }

  async function openCustomer(c) {
    const { data } = await axios.get(`${API}/api/customers/${c._id}`);
    setSelected(data);
  }

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    (c.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (c.phone || '').includes(search)
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <div>
        <h2>Customers</h2>
        <input placeholder="Search name/email/phone" value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', marginBottom: 8 }} />
        <ul style={{ border: '1px solid #ddd', padding: 8, maxHeight: 300, overflowY: 'auto' }}>
          {filtered.map(c => (
            <li key={c._id} style={{ cursor: 'pointer', padding: 4 }} onClick={() => openCustomer(c)}>
              <strong>{c.name}</strong> — {c.email || '—'} — {c.phone || '—'}
            </li>
          ))}
        </ul>
        <h3 style={{ marginTop: 16 }}>Add Customer</h3>
        <form onSubmit={createCustomer} style={{ display: 'grid', gap: 6 }}>
          <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <button type="submit">Save</button>
        </form>
      </div>
      <div>
        <h2>Customer Details</h2>
        {!selected ? <p>Select a customer to view details.</p> : (
          <div>
            <p><strong>Name:</strong> {selected.customer.name}</p>
            <p><strong>Email:</strong> {selected.customer.email || '—'}</p>
            <p><strong>Phone:</strong> {selected.customer.phone || '—'}</p>
            <h3>Orders ({selected.orders.length})</h3>
            <ul>
              {selected.orders.map(o => (
                <li key={o._id}>{o.serviceType} — ₹{o.price} — {o.status}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
