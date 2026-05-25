import React, { useState, useContext } from 'react';
import { BillingContext } from '../context/BillingContext';
import Input from '../components/Input';
import Button from '../components/Button';
import Table from '../components/Table';

export default function Inventory() {
  const { products, addProduct } = useContext(BillingContext);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    addProduct({ name, price: parseFloat(price) });
    setName('');
    setPrice('');
  };

  return (
    <div>
      <form onSubmit={handleSave} style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
        <h3 style={{ margin: '0 0 16px 0' }}>Add New Bill</h3>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
          <div style={{ flex: 2 }}><Input label="Bill Name" value={name} onChange={e => setName(e.target.value)} required /></div>
          <div style={{ flex: 1 }}><Input label="Rate (₹)" type="number" value={price} onChange={e => setPrice(e.target.value)} required /></div>
          <div style={{ marginBottom: '16px' }}><Button type="submit">Add to List</Button></div>
        </div>
      </form>
      <Table
        headers={['Bill ID', 'Name', 'Amount']}
        data={products}
        renderRow={(p) => (
          <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
            <td style={{ padding: '12px 16px' }}>{p.id}</td>
            <td style={{ padding: '12px 16px', fontWeight: '500' }}>{p.name}</td>
            <td style={{ padding: '12px 16px' }}>₹{p.price.toFixed(2)}</td>
          </tr>
        )}
      />
    </div>
  );
}
