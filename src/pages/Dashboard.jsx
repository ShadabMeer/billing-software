import React, { useState } from 'react';
import { useInvoices } from '../context/InvoiceContext'; 

function Dashboard() {
  const contextData = useInvoices();
  const { invoices, toggleInvoiceStatus } = contextData || { invoices: [] };

  const [filterStatus, setFilterStatus] = useState('ALL');
  const [expandedRowId, setExpandedRowId] = useState(null);

  // Modal aur Payment form ke liye states
  const [showModal, setShowModal] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState(null);
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [bankName, setBankName] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [receivedDate, setReceivedDate] = useState(new Date().toISOString().split('T')[0]);

  const toggleRow = (id) => {
    setExpandedRowId(expandedRowId === id ? null : id);
  };

  // Status handle karne ka naya tarika
  const handleStatusClick = (invoiceId, currentStatus) => {
    if (String(currentStatus).toUpperCase() === 'PAID') {
      // Agar pehle se Paid hai, toh click karne par bina kuch pooche Unpaid kar do
      if (toggleInvoiceStatus) toggleInvoiceStatus(invoiceId);
    } else {
      // Agar Unpaid hai, toh pehle Modal kholo taaki details li ja sakein
      setSelectedInvoiceId(invoiceId);
      setShowModal(true);
    }
  };

  // Form submit karne par context mein data bhejna
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (toggleInvoiceStatus && selectedInvoiceId !== null) {
      const details = {
        mode: paymentMode,
        bankName: paymentMode !== 'CASH' ? bankName : 'N/A',
        transactionId: paymentMode !== 'CASH' ? transactionId : 'N/A',
        date: receivedDate
      };
      
      toggleInvoiceStatus(selectedInvoiceId, details);
      
      // Form fields reset aur modal close
      setShowModal(false);
      setSelectedInvoiceId(null);
      setBankName('');
      setTransactionId('');
      setPaymentMode('UPI');
    }
  };

  // --- Calculations for Cards ---
  const totalBillsCount = invoices.length;
  const paidBillsCount = invoices.filter(inv => inv && String(inv.status).toUpperCase() === 'PAID').length;
  const unpaidBillsCount = invoices.filter(inv => inv && String(inv.status).toUpperCase() === 'UNPAID').length;

  const grandTotalAmount = invoices.reduce((sum, inv) => {
    if (inv && inv.total) {
      const numericValue = parseFloat(String(inv.total).replace(/[^0-9.]/g, '')) || 0;
      return sum + numericValue;
    }
    return sum;
  }, 0);

  const paidBillsAmount = invoices.reduce((sum, inv) => {
    if (inv && String(inv.status).toUpperCase() === 'PAID' && inv.total) {
      const numericValue = parseFloat(String(inv.total).replace(/[^0-9.]/g, '')) || 0;
      return sum + numericValue;
    }
    return sum;
  }, 0);

  const unpaidBillsAmount = invoices.reduce((sum, inv) => {
    if (inv && String(inv.status).toUpperCase() === 'UNPAID' && inv.total) {
      const numericValue = parseFloat(String(inv.total).replace(/[^0-9.]/g, '')) || 0;
      return sum + numericValue;
    }
    return sum;
  }, 0);

  const filteredInvoices = invoices.filter(inv => {
    if (!inv) return false;
    if (filterStatus === 'ALL') return true;
    return String(inv.status).toUpperCase() === filterStatus;
  });

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Dashboard</h2>
      
      {/* Stats Cards Row */}
      <div style={styles.statsRow}>
        <div 
          onClick={() => { setFilterStatus('ALL'); setExpandedRowId(null); }}
          style={{ 
            ...styles.card, 
            borderLeft: '6px solid #0066ff',
            backgroundColor: filterStatus === 'ALL' ? '#e6f0ff' : 'white',
            transform: filterStatus === 'ALL' ? 'scale(1.02)' : 'scale(1)'
          }}
        >
          <div style={{ ...styles.cardLabel, color: '#0066ff' }}>Total Amount (ALL: {totalBillsCount})</div>
          <div style={{ ...styles.cardValue, color: '#0066ff' }}>
            ₹{grandTotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
          </div>
          <div style={styles.clickHint}>Click to show all</div>
        </div>
        
        <div 
          onClick={() => { setFilterStatus('PAID'); setExpandedRowId(null); }}
          style={{ 
            ...styles.card, 
            borderLeft: '6px solid #2ecc71',
            backgroundColor: filterStatus === 'PAID' ? '#eafaf1' : 'white',
            transform: filterStatus === 'PAID' ? 'scale(1.02)' : 'scale(1)'
          }}
        >
          <div style={{ ...styles.cardLabel, color: '#2ecc71' }}>Paid Total (Count: {paidBillsCount})</div>
          <div style={{ ...styles.cardValue, color: '#2ecc71' }}>
            ₹{paidBillsAmount.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
          </div>
          <div style={styles.clickHint}>Click to show paid</div>
        </div>
        
        <div 
          onClick={() => { setFilterStatus('UNPAID'); setExpandedRowId(null); }}
          style={{ 
            ...styles.card, 
            borderLeft: '6px solid #e74c3c',
            backgroundColor: filterStatus === 'UNPAID' ? '#fdedec' : 'white',
            transform: filterStatus === 'UNPAID' ? 'scale(1.02)' : 'scale(1)'
          }}
        >
          <div style={{ ...styles.cardLabel, color: '#e74c3c' }}>Unpaid Total (Count: {unpaidBillsCount})</div>
          <div style={{ ...styles.cardValue, color: '#e74c3c' }}>
            ₹{unpaidBillsAmount.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
          </div>
          <div style={styles.clickHint}>Click to show unpaid</div>
        </div>
      </div>

      {/* Main Bills Table Card */}
      <div style={styles.tableCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 style={{ ...styles.tableTitle, margin: 0 }}>
            Showing: <span style={{ color: filterStatus === 'ALL' ? '#0066ff' : filterStatus === 'PAID' ? '#2ecc71' : '#e74c3c' }}>{filterStatus} BILLS</span>
          </h3>
          <span style={{ fontSize: '12px', color: '#7f8c8d', backgroundColor: '#f1f5f9', padding: '4px 12px', borderRadius: '20px' }}>
            Bills Count: {filteredInvoices.length}
          </span>
        </div>

        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeaderRow}>
              <th style={styles.th}>Bill No.</th>
              <th style={styles.th}>Customer Name</th>
              <th style={styles.th}>Items Count</th>
              <th style={styles.th}>Bill Amount (₹)</th>
              <th style={{ ...styles.th, textAlign: 'center' }}>Settlement Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.length > 0 ? (
              filteredInvoices.map((invoice, index) => {
                const targetId = invoice.id || invoice._id || index;
                const isExpanded = expandedRowId === targetId;
                const itemsCount = invoice.items ? invoice.items.length : 0;

                return (
                  <React.Fragment key={targetId}>
                    {/* Invoice Main Row */}
                    <tr 
                      onClick={() => toggleRow(targetId)}
                      style={{ 
                        ...styles.tableRow, 
                        backgroundColor: isExpanded ? '#f8fafc' : 'transparent',
                        cursor: 'pointer'
                      }}
                    >
                      <td style={{ ...styles.td, fontWeight: 'bold', color: '#0066ff' }}>
                        {invoice.billNo} {isExpanded ? '🔼' : '🔽'}
                      </td>
                      <td style={{ ...styles.td, fontWeight: '600' }}>{invoice.customerName}</td>
                      <td style={styles.td}>
                        <span style={styles.itemCountBadge}>{itemsCount} Items</span>
                      </td>
                      <td style={{ ...styles.td, fontWeight: 'bold' }}>
                        ₹{Number(invoice.total || 0).toLocaleString('en-IN')}
                      </td>
                      <td style={{ ...styles.td, textAlign: 'center' }}>
                        <span 
                          onClick={(e) => {
                            handleStatusClick(targetId, invoice.status);
                            e.stopPropagation(); 
                          }}
                          style={{
                            ...styles.statusBadge,
                            cursor: 'pointer',
                            border: String(invoice.status).toUpperCase() === 'PAID' ? '1px solid #2ecc71' : '1px solid #e74c3c',
                            color: String(invoice.status).toUpperCase() === 'PAID' ? '#27ae60' : '#c0392b',
                            backgroundColor: String(invoice.status).toUpperCase() === 'PAID' ? '#eafaf1' : '#fdedec',
                          }}
                          title={String(invoice.status).toUpperCase() === 'PAID' ? "Mark Unpaid" : "Click to add Bank Details & Pay"}
                        >
                          {invoice.status}
                        </span>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr>
                        <td colSpan="5" style={{ backgroundColor: '#f8fafc', padding: '15px 20px' }}>
                          
                      
                          {invoice.paymentInfo && (
                            <div style={styles.paymentInfoCard}>
                              <h4 style={{ margin: '0 0 10px 0', color: '#27ae60', fontSize: '13px', textTransform: 'uppercase' }}>
                                💰 Payment &amp; Bank Details
                              </h4>
                              <div style={styles.paymentGrid}>
                                <div><strong>Mode:</strong> {invoice.paymentInfo.mode}</div>
                                <div><strong>Received Date:</strong> {invoice.paymentInfo.date}</div>
                                {invoice.paymentInfo.mode !== 'CASH' && (
                                  <>
                                    <div><strong>Bank Name:</strong> {invoice.paymentInfo.bankName || '—'}</div>
                                    <div><strong>Txn / Ref No:</strong> {invoice.paymentInfo.transactionId || '—'}</div>
                                  </>
                                )}
                              </div>
                            </div>
                          )}
                              
                          <div style={styles.nestedContainer}>
                            <div style={styles.nestedTitle}>Items Logged under {invoice.billNo}:</div>
                            <table style={styles.nestedTable}>
                              <thead>
                                <tr style={styles.nestedHeaderRow}>
                                  <th style={styles.nestedTh}>S.No</th>
                                  <th style={styles.nestedTh}>Description</th>
                                  <th style={styles.nestedTh}>Qty</th>
                                  <th style={styles.nestedTh}>Rate</th>
                                  <th style={styles.nestedTh}>Total</th>
                                </tr>
                              </thead>
                              <tbody>
                                {invoice.items && invoice.items.length > 0 ? (
                                  invoice.items.map((item, itemIdx) => (
                                    <tr key={itemIdx} style={styles.nestedRow}>
                                      <td style={styles.nestedTd}>{itemIdx + 1}</td>
                                      <td style={{ ...styles.nestedTd, fontWeight: '500' }}>{item.description}</td>
                                      <td style={styles.nestedTd}>{item.quantity}</td>
                                      <td style={styles.nestedTd}>₹{Number(item.rate || 0).toLocaleString('en-IN')}</td>
                                      <td style={{ ...styles.nestedTd, fontWeight: '700' }}>₹{Number(item.total || 0).toLocaleString('en-IN')}</td>
                                    </tr>
                                  ))
                                ) : (
                                  <tr>
                                    <td colSpan="5" style={styles.nestedTd}>
                                      {invoice.description || 'No detailed items list array found.'}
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
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: '#888', fontWeight: '500' }}>
                  No {filterStatus !== 'ALL' ? filterStatus : ''} records available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- POPUP MODAL FOR COLLECTING BANK DETAILS --- */}
      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalBox}>
            <h3 style={{ margin: '0 0 15px 0', color: '#2c3e50' }}>Enter Payment / Bank Details</h3>
            
            <form onSubmit={handlePaymentSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Payment Method:</label>
                <select 
                  value={paymentMode} 
                  onChange={(e) => setPaymentMode(e.target.value)}
                  style={styles.input}
                >
                  <option value="UPI">UPI (Google Pay / PhonePe / Paytm)</option>
                  <option value="BANK_TRANSFER">Net Banking / IMPS / NEFT</option>
                  <option value="CHEQUE">Cheque</option>
                  <option value="CASH">Cash</option>
                </select>
              </div>

              {paymentMode !== 'CASH' && (
                <>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Bank / Platform Name:</label>
                    <input 
                      type="text" 
                      placeholder="e.g. SBI, HDFC, GPay" 
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      style={styles.input}
                      required
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Transaction ID / Ref No:</label>
                    <input 
                      type="text" 
                      placeholder="e.g. UTR Number ya Cheque No." 
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      style={styles.input}
                      required
                    />
                  </div>
                </>
              )}

              <div style={styles.formGroup}>
                <label style={styles.label}>Payment Received Date:</label>
                <input 
                  type="date" 
                  value={receivedDate}
                  onChange={(e) => setReceivedDate(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.modalActions}>
                <button 
                  type="button" 
                  onClick={() => { setShowModal(false); setSelectedInvoiceId(null); }} 
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  Save &amp; Mark Paid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '24px', backgroundColor: '#f8f9fa', minHeight: '100vh', width: '100%', fontFamily: 'sans-serif' },
  title: { fontSize: '24px', marginBottom: '25px', color: '#2c3e50', fontWeight: '700' },
  statsRow: { display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' },
  card: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', minWidth: '220px', flex: 1, cursor: 'pointer', transition: 'all 0.2s ease', userSelect: 'none' },
  cardLabel: { fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' },
  cardValue: { fontSize: '28px', fontWeight: 'bold' },
  clickHint: { fontSize: '11px', color: '#94a3b8', marginTop: '6px', fontStyle: 'italic' },
  tableCard: { backgroundColor: 'white', borderRadius: '8px', padding: '24px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginTop: '20px' },
  tableTitle: { fontSize: '16px', color: '#2c3e50', fontWeight: '600' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHeaderRow: { backgroundColor: '#1e75ff', color: 'white' },
  th: { padding: '12px', textAlign: 'left', fontSize: '13px', fontWeight: '600' },
  tableRow: { borderBottom: '1px solid #dee2e6', transition: 'background-color 0.2s' },
  td: { padding: '14px 12px', fontSize: '13px', color: '#495057' },
  statusBadge: { padding: '6px 12px', borderRadius: '4px', fontWeight: 'bold', fontSize: '11px', display: 'inline-block', width: '80px', textAlign: 'center', userSelect: 'none' },
  itemCountBadge: { backgroundColor: '#f1f5f9', color: '#475569', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' },
  
  // Payment Info Block inside Expanded Row
  paymentInfoCard: { backgroundColor: '#eafaf1', border: '1px solid #2ecc71', borderRadius: '6px', padding: '15px', marginBottom: '15px' },
  paymentGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', fontSize: '13px', color: '#27ae60' },

  nestedContainer: { padding: '12px', backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #cbd5e1' },
  nestedTitle: { fontSize: '12px', fontWeight: '700', color: '#475569', marginBottom: '6px' },
  nestedTable: { width: '100%', borderCollapse: 'collapse' },
  nestedHeaderRow: { backgroundColor: '#f1f5f9', borderBottom: '1px solid #cbd5e1' },
  nestedTh: { padding: '6px 10px', textAlign: 'left', fontSize: '11px', color: '#475569' },
  nestedRow: { borderBottom: '1px solid #f1f5f9' },
  nestedTd: { padding: '8px 10px', fontSize: '12px', color: '#334155' },

  // Modal Styles
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalBox: { backgroundColor: 'white', padding: '25px', borderRadius: '8px', width: '100%', maxWidth: '450px', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' },
  formGroup: { marginBottom: '15px' },
  label: { display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#4a5568', marginBottom: '5px' },
  input: { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' },
  modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' },
  cancelBtn: { padding: '10px 18px', border: 'none', backgroundColor: '#cbd5e1', color: '#475569', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' },
  submitBtn: { padding: '10px 18px', border: 'none', backgroundColor: '#2ecc71', color: 'white', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }
};

export default Dashboard;