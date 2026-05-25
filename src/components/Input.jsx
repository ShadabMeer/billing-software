import React from 'react';

export default function Input({ label, type = 'text', value, onChange, placeholder, required }) {
  return (
    <div style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && <label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          padding: '10px',
          border: '1px solid #cccccc',
          borderRadius: '6px',
          fontSize: '14px'
        }}
      />
    </div>
  );
}