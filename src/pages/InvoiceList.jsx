import React, { useState } from 'react';
import { useInvoices } from '../context/InvoiceContext';

function InvoiceList() {
  const { invoices } = useInvoices();
  // Khule huye rows ko track karne ke liye state
  const [expandedRowId, setExpandedRowId] = useState(null);

  const toggleRow = (id) => {
    setExpandedRowId(expandedRowId === id ? null : id);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(amount) || 0);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={{ marginBottom: '20px' }}>
          <h2 style={styles.heading}>Summary Ledger Log</h2>
          <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>
            💡 Click on any row to view full items breakdown and itemized descriptions.
          </p>
        </div>
        
        <div style={styles.tableResponsive}>
          <table style={styles.table}>
            <thead>
              <tr style={{ backgroundColor: '#0066ff', color: 'white' }}>
                <th style={styles.th}>Filing Date</th>
                <th style={styles.th}>Bill / Challan No.</th>
                <th style={styles.th}>Customer Details</th>
                <th style={styles.th}>Site Name</th>
                <th style={styles.th}>Total Items</th>
                <th style={styles.th}>Grand Total</th>
                <th style={{ ...styles.th, textAlign: 'center' }}>Settlement Status</th>
              </tr>
            </thead>
            <tbody>
              {!invoices || invoices.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>
                    No history logs found.
                  </td>
                </tr>
              ) : (
                invoices.map((invoice, index) => {
                  const currentId = invoice.id || index;
                  const isExpanded = expandedRowId === currentId;
                  const totalItemsCount = invoice.items ? invoice.items.length : 0;

                  return (
                    <React.Fragment key={currentId}>
                      {/* Main Main Row */}
                      <tr 
                        onClick={() => toggleRow(currentId)} 
                        style={{ 
                          ...styles.tableRow, 
                          backgroundColor: isExpanded ? '#f8fafc' : 'transparent',
                          cursor: 'pointer' 
                        }}
                      >
                        <td style={styles.td}>{invoice.date}</td>
                        <td style={{ ...styles.td, fontWeight: 'bold', color: '#0066ff' }}>
                          {invoice.billNo} {isExpanded ? '🔼' : '🔽'}
                        </td>
                        <td style={styles.td}>
                          <div style={{ fontWeight: 'bold' }}>{invoice.customerName}</div>
                          <div style={{ fontSize: '12px', color: '#7f8c8d' }}>{invoice.customerPhone || '—'}</div>
                        </td>
                        <td style={styles.td}>{invoice.siteName || '—'}</td>
                        <td style={styles.td}>
                          <span style={styles.itemCountBadge}>
                            {totalItemsCount} {totalItemsCount > 1 ? 'Items' : 'Item'}
                          </span>
                        </td>
                        <td style={{ ...styles.td, fontWeight: 'bold', color: '#1e293b' }}>
                          {formatCurrency(invoice.total)}
                        </td>
                        <td style={{ ...styles.td, textAlign: 'center' }}>
                          <span style={{
                            ...styles.statusBadge,
                            border: invoice.status === 'PAID' ? '1px solid #2ecc71' : '1px solid #e74c3c',
                            color: invoice.status === 'PAID' ? '#27ae60' : '#c0392b',
                            backgroundColor: invoice.status === 'PAID' ? '#eafaf1' : '#fdedec',
                          }}>
                            {invoice.status}
                          </span>
                        </td>
                      </tr>

                      {/* Nested Dropdown Table Row (Particulars Breakdown) */}
                      {isExpanded && (
                        <tr>
                          <td colSpan="7" style={{ backgroundColor: '#f8fafc', padding: '12px 24px' }}>
                            <div style={styles.nestedContainer}>
                              <div style={styles.nestedTitle}>Detailed Particulars Breakdown:</div>
                              <table style={styles.nestedTable}>
                                <thead>
                                  <tr style={styles.nestedHeaderRow}>
                                    <th style={styles.nestedTh}>S.No</th>
                                    <th style={styles.nestedTh}>Description / Particulars</th>
                                    <th style={styles.nestedTh}>Qty</th>
                                    <th style={styles.nestedTh}>Rate</th>
                                    <th style={styles.nestedTh}>Total Amount</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {invoice.items && invoice.items.length > 0 ? (
                                    invoice.items.map((item, itemIdx) => (
                                      <tr key={itemIdx} style={styles.nestedRow}>
                                        <td style={styles.nestedTd}>{itemIdx + 1}</td>
                                        <td style={{ ...styles.nestedTd, fontWeight: '500' }}>{item.description}</td>
                                        <td style={styles.nestedTd}>{item.quantity || 1}</td>
                                        <td style={styles.nestedTd}>₹{Number(item.rate || 0).toLocaleString('en-IN')}</td>
                                        <td style={{ ...styles.nestedTd, fontWeight: '700' }}>₹{Number(item.total || 0).toLocaleString('en-IN')}</td>
                                      </tr>
                                    ))
                                  ) : (
                                    <tr>
                                      <td colSpan="5" style={styles.nestedTd}>
                                        Old Record Format: {invoice.description || 'No data found.'}
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '20px', backgroundColor: '#f1f2f6', minHeight: '100vh' },
  card: { backgroundColor: 'white', borderRadius: '12px', padding: '30px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' },
  heading: { fontSize: '24px', marginBottom: '6px', color: '#2c3e50', fontWeight: '700' },
  tableResponsive: { width: '100%', overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '14px', textAlign: 'left', fontSize: '14px' },
  tableRow: { borderBottom: '1px solid #e2e8f0', transition: 'background-color 0.2s' },
  td: { padding: '18px 14px', fontSize: '14px', color: '#2c3e50' },
  itemCountBadge: {
    backgroundColor: '#f1f5f9',
    color: '#475569',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '600',
    border: '1px solid #e2e8f0'
  },
  statusBadge: {
    padding: '6px 16px', borderRadius: '6px', fontWeight: 'bold', fontSize: '13px', display: 'inline-block', width: '85px', textAlign: 'center'
  },
  nestedContainer: {
    padding: '12px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
  },
  nestedTitle: { fontSize: '13px', fontWeight: '700', color: '#475569', marginBottom: '8px', textTransform: 'uppercase' },
  nestedTable: { width: '100%', borderCollapse: 'collapse' },
  nestedHeaderRow: { backgroundColor: '#f1f5f9', borderBottom: '2px solid #cbd5e1' },
  nestedTh: { padding: '8px 12px', textAlign: 'left', fontSize: '12px', color: '#475569', fontWeight: '700' },
  nestedRow: { borderBottom: '1px solid #f1f5f9' },
  nestedTd: { padding: '10px 12px', fontSize: '13px', color: '#334155' }
};

export default InvoiceList;