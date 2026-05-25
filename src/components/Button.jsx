// src/components/Button.jsx
import React from 'react';

export default function Button({ children, onClick, type = 'button', variant = 'primary' }) {
  const styles = {
    padding: '10px 18px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    backgroundColor: variant === 'primary' ? '#0052cc' : '#f4f5f7',
    color: variant === 'primary' ? '#ffffff' : '#333333'
  };

  return (
    <button type={type} onClick={onClick} style={styles}>
      {children}
    </button>
  );
}