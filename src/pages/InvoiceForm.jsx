import React, { useState } from 'react';
import { useInvoices } from '../context/InvoiceContext'; 

function InvoiceForm({ goToDashboard }) {
  const { addInvoice } = useInvoices();

  const [billNo, setBillNo] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [siteName, setSiteName] = useState('');
  const [status, setStatus] = useState('UNPAID');

  const [items, setItems] = useState([
    { description: '', quantity: '', rate: '', total: 0 }
  ]);

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;

    if (field === 'quantity' || field === 'rate') {
      const qty = parseFloat(updatedItems[index].quantity) || 0;
      const rate = parseFloat(updatedItems[index].rate) || 0;
      updatedItems[index].total = qty * rate;
    }

    setItems(updatedItems);
  };

  // Nayi Khali Row Add karne ke liye function
  const addItemRow = () => {
    setItems([...items, { description: '', quantity: '', rate: '', total: 0 }]);
  };

  // Kisi row ko delete karne ke liye function
  const removeItemRow = (index) => {
    if (items.length > 1) {
      const updatedItems = items.filter((_, i) => i !== index);
      setItems(updatedItems);
    } else {
      alert("Minimum 1 item should be added!");
    }
  };

  // Sabhi items ka grand total nikalne ke liye reducer logic
  const grandTotal = items.reduce((sum, item) => sum + (item.total || 0), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validations
    if (!billNo || !customerName) {
      alert("Please fill required fields !");
      return;
    }

    if (!items[0].description) {
      alert("Please add at least one item description!");
      return;
    }

    // Live date string generation (DD/MM/YYYY)
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    // Context database me save karne ke liye structured object
    const newInvoice = {
      id: Date.now().toString(), 
      date: formattedDate,
      billNo,
      customerName,
      customerPhone,
      siteName,
      status,
      items, 
      total: grandTotal 
    };

    addInvoice(newInvoice);

    
    setBillNo('');
    setCustomerName('');
    setCustomerPhone('');
    setSiteName('');
    setStatus('UNPAID');
    setItems([{ description: '', quantity: '', rate: '', total: 0 }]);

    alert("New Bill added successfully!");

    if (goToDashboard) {
      goToDashboard();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <div style={styles.headerSection}>
          <h3 style={styles.heading}>Create New Invoice / Challan</h3>
          <p style={styles.subHeading}>Manage client details and append multiple inventory items</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          
          <div style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Bill / Challan No. *</label>
              <input 
                type="text" 
                value={billNo} 
                onChange={(e) => setBillNo(e.target.value)} 
                style={styles.inputField} 
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Customer Name *</label>
              <input 
                type="text" 
                value={customerName} 
                onChange={(e) => setCustomerName(e.target.value)} 
                style={styles.inputField} 
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Phone Number</label>
              <input 
                type="tel" 
                value={customerPhone} 
                onChange={(e) => setCustomerPhone(e.target.value)} 
                style={styles.inputField} 
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Site Name / Location</label>
              <input 
                type="text" 
                value={siteName} 
                onChange={(e) => setSiteName(e.target.value)} 
                style={styles.inputField} 
              />
            </div>
          </div>

          {/* Section 2: Dynamic Particulars Item Table */}
          <div style={styles.itemsSection}>
            <h4 style={styles.sectionTitle}>Particulars / Items Ledger</h4>
            
            <div style={styles.tableResponsive}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeaderRow}>
                    <th style={{ ...styles.th, width: '50px', textAlign: 'center' }}>S.No</th>
                    <th style={styles.th}>Particulars Description</th>
                    <th style={{ ...styles.th, width: '100px' }}>Qty</th>
                    <th style={{ ...styles.th, width: '120px' }}>Rate (₹)</th>
                    <th style={{ ...styles.th, width: '130px' }}>Total (₹)</th>
                    <th style={{ ...styles.th, width: '60px', textAlign: 'center' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={index} style={styles.tableRow}>
                      {/* Serial Number Counter */}
                      <td style={{ ...styles.td, textAlign: 'center', fontWeight: '600', color: '#64748b' }}>
                        {index + 1}
                      </td>
                      
                      {/* Description Input */}
                      <td style={styles.td}>
                        <input 
                          type="text"
                          placeholder="Item name / service details"
                          value={item.description}
                          onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                          style={styles.tableInput}
                        />
                      </td>
                      
                      {/* Quantity Input */}
                      <td style={styles.td}>
                        <input 
                          type="number"
                          placeholder="0"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                          style={styles.tableInput}
                        />
                      </td>
                      
                      {/* Rate Input */}
                      <td style={styles.td}>
                        <input 
                          type="number"
                          placeholder="0.00"
                          value={item.rate}
                          onChange={(e) => handleItemChange(index, 'rate', e.target.value)}
                          style={styles.tableInput}
                        />
                      </td>
                      
                      {/* Single Item Row Total Output (Read-only) */}
                      <td style={{ ...styles.td, fontWeight: '700', color: '#1e293b' }}>
                        ₹{item.total.toLocaleString('en-IN')}
                      </td>
                      
                      {/* Delete Button */}
                      <td style={{ ...styles.td, textAlign: 'center' }}>
                        <button 
                          type="button" 
                          onClick={() => removeItemRow(index)}
                          style={styles.deleteButton}
                          title="Delete Row"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add More Items Option */}
            <button type="button" onClick={addItemRow} style={styles.addButton}>
              ➕ Add Another Item Row
            </button>
          </div>
          
          {/* Section 3: Settlement Status & Auto Grand Total Summary */}
          <div style={styles.summarySection}>
            <div style={{ ...styles.fieldGroup, maxWith: '250px' }}>
              <label style={styles.label}>Settlement Status</label>
              <select 
                value={status} 
                onChange={(e) => setStatus(e.target.value)} 
                style={{
                  ...styles.inputField,
                  fontWeight: '700',
                  ...(status === 'PAID' ? styles.statusPaid : styles.statusUnpaid)
                }}
              >
                <option value="UNPAID">🔴 UNPAID</option>
                <option value="PAID">🟢 PAID</option>
              </select>
            </div>

            <div style={styles.grandTotalBox}>
              <span style={styles.grandTotalLabel}>Grand Total:</span>
              <span style={styles.grandTotalAmount}>₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Action Footer */}
          <div style={styles.buttonGroup}>
            {goToDashboard && (
              <button type="button" onClick={goToDashboard} style={styles.cancelButton}>
                Cancel & Go Back
              </button>
            )}
            <button type="submit" style={styles.submitButton}>
              Save & Log Invoice
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '40px 20px',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  formCard: {
    width: '100%',
    maxWidth: '850px', // Content badhne par card width ko badhakar wide layout kiya gaya hai
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '36px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
    border: '1px solid #e2e8f0'
  },
  headerSection: {
    marginBottom: '28px',
    borderBottom: '1px solid #f1f5f9',
    paddingBottom: '16px'
  },
  heading: { margin: '0 0 6px 0', color: '#0f172a', fontSize: '24px', fontWeight: '700' },
  subHeading: { margin: 0, color: '#64748b', fontSize: '14px' },
  form: { display: 'flex', flexDirection: 'column', gap: '24px' },
  row: { display: 'flex', gap: '16px', width: '100%' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 },
  label: { fontSize: '13px', fontWeight: '600', color: '#475569' },
  inputField: { 
    padding: '12px 14px', 
    borderRadius: '8px', 
    border: '1px solid #cbd5e1', 
    fontSize: '14px', 
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    outline: 'none'
  },
  itemsSection: {
    backgroundColor: '#f8fafc',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0'
  },
  sectionTitle: { margin: '0 0 16px 0', color: '#1e293b', fontSize: '15px', fontWeight: '700' },
  tableResponsive: { width: '100%', overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', minWidth: '700px' },
  tableHeaderRow: { borderBottom: '2px solid #e2e8f0' },
  th: { padding: '10px 8px', textAlign: 'left', color: '#475569', fontSize: '13px', fontWeight: '700' },
  tableRow: { borderBottom: '1px solid #e2e8f0' },
  td: { padding: '12px 8px', fontSize: '14px', verticalAlign: 'middle' },
  tableInput: {
    width: '100%',
    padding: '8px 10px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#ffffff',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  deleteButton: {
    backgroundColor: 'transparent',
    color: '#ef4444',
    border: 'none',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '4px',
    transition: 'background-color 0.2s'
  },
  addButton: {
    marginTop: '14px',
    padding: '10px 16px',
    backgroundColor: '#ffffff',
    color: '#0066ff',
    border: '1px dashed #0066ff',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '13px',
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.2s'
  },
  summarySection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '10px',
    padding: '16px 0',
    borderTop: '1px solid #f1f5f9'
  },
  grandTotalBox: {
    textAlign: 'right',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  grandTotalLabel: { fontSize: '14px', fontWeight: '600', color: '#64748b' },
  grandTotalAmount: { fontSize: '26px', fontWeight: '800', color: '#0066ff' },
  statusPaid: { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0', color: '#166534' },
  statusUnpaid: { backgroundColor: '#fef2f2', borderColor: '#fecaca', color: '#991b1b' },
  buttonGroup: { display: 'flex', gap: '12px' },
  cancelButton: {
    padding: '12px 20px',
    backgroundColor: '#ffffff',
    color: '#64748b',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    flex: 1
  },
  submitButton: { 
    padding: '12px 24px', 
    backgroundColor: '#0066ff', 
    color: '#ffffff', 
    border: 'none', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontWeight: '600',
    flex: 2,
    boxShadow: '0 4px 12px rgba(0, 102, 255, 0.15)'
  }
};

export default InvoiceForm;