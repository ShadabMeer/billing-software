import React from 'react';

export default function Table({ headers, data, renderRow }) {
  return (
    <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: '#f4f5f7', borderBottom: '2px solid #e1e4e8' }}>
            {headers.map((h, i) => (
              <th key={i} style={{ padding: '12px 16px', fontSize: '14px', color: '#5e6c84' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={headers.length} style={{ padding: '24px', textAlign: 'center', color: '#888' }}>No records found.</td>
            </tr>
          ) : (
            data.map((item, index) => renderRow(item, index))
          )}
        </tbody>
      </table>
    </div>
  );
}   