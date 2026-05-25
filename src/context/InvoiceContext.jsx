import React, { createContext, useState, useContext, useEffect } from 'react';

const InvoiceContext = createContext();

export function InvoiceProvider({ children }) {
  // 💾 100% SECURE STORAGE: Pehle hard-drive check karega
  const [invoices, setInvoices] = useState(() => {
    const localData = localStorage.getItem('stored_invoices');
    
    if (localData) {
      try {
        const parsed = JSON.parse(localData);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (e) {
        console.error("Error loading localStorage data", e);
      }
    }
    
    return [
      { id: '1', date: '18/05/2026', billNo: '#2004', customerName: 'abc', customerPhone: '98129...', siteName: 'Mumbai Main Site', description: 'steel (x520)', total: '45000', status: 'PAID' },
      { id: '2', date: '18/05/2026', billNo: '#2003', customerName: 'xyz', customerPhone: '25874...', siteName: 'Mumbai Main Site', description: 'cement (x1)', total: '12000', status: 'UNPAID' },
      { id: '3', date: '19/05/2026', billNo: '#2002', customerName: 'abc', customerPhone: '98129...', siteName: 'Mumbai Main Site', description: 'blocks', total: '8500', status: 'PAID' },
      { id: '4', date: '18/05/2026', billNo: '#2004', customerName: 'abc', customerPhone: '98129...', siteName: 'Mumbai Main Site', description: 'steel (x520)', total: '45000', status: 'PAID' },
      { id: '5', date: '18/05/2026', billNo: '#2003', customerName: 'xyz', customerPhone: '25874...', siteName: 'Mumbai Main Site', description: 'cement (x1)', total: '12000', status: 'UNPAID' },
      { id: '6', date: '19/05/2026', billNo: '#2002', customerName: 'abc', customerPhone: '98129...', siteName: 'Mumbai Main Site', description: 'blocks', total: '8500', status: 'PAID' }
  
    ];
  });

  useEffect(() => {
    localStorage.setItem('stored_invoices', JSON.stringify(invoices));
  }, [invoices]);

  const addInvoice = (newInvoice) => {
    setInvoices((prevInvoices) => {
      const updatedList = [...prevInvoices, newInvoice];
      localStorage.setItem('stored_invoices', JSON.stringify(updatedList)); 
      return updatedList;
    });
  };

  const toggleInvoiceStatus = (id) => {
    setInvoices((prevInvoices) => {
      const updatedList = prevInvoices.map((inv) => {
        if (inv.id === id) {
          const currentStatus = String(inv.status).toUpperCase();
          return {
            ...inv,
            status: currentStatus === 'PAID' ? 'UNPAID' : 'PAID'
          };
        }
        return inv;
      });
      localStorage.setItem('stored_invoices', JSON.stringify(updatedList)); // Force Sync Immediate
      return updatedList;
    });
  };

  return (
    <InvoiceContext.Provider value={{ invoices, addInvoice, toggleInvoiceStatus, setInvoices }}>
      {children}
    </InvoiceContext.Provider>
  );
}

export function useInvoices() {
  return useContext(InvoiceContext);
}