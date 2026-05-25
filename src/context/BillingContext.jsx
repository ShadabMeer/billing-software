import React, { createContext, useState, useEffect } from 'react';

export const BillingContext = createContext();

export function BillingProvider({ children }) {
  // 1. Browser se purana saved data nikalne ke liye
  const [invoices, setInvoices] = useState(() => {
    try {
      const saved = localStorage.getItem('invoices');
      return saved ? JSON.parse(saved) : []; // Agar data hai toh load hoga, nahi toh khali array
    } catch (e) {
      console.error("Failed to parse invoices data from storage:", e);
      return [];
    }
  });

  // 2. Jab bhi koi naya bill banega, ye line use hamesha ke liye browser me save kar degi
  useEffect(() => {
    localStorage.setItem('invoices', JSON.stringify(invoices || []));
  }, [invoices]);

  // 3. Naya bill add karne ka code (Isme auto unique ID generator daal diya hai)
  const addInvoice = (newInvoice) => {
    setInvoices((prev) => {
      const currentInvoices = prev || [];
      
      const invoiceWithId = {
        ...newInvoice,
        id: newInvoice.id || Date.now() + Math.random().toString(36).substr(2, 9) // Unique ID generate karega taaki bill delete ya overwrite na ho
      };

      return [invoiceWithId, ...currentInvoices];
    });
  };

  // 4. Status update karne ka code (Paid / Unpaid badalne ke liye)
  const updateInvoiceStatus = (invoiceId, newStatus) => {
    setInvoices((prevInvoices) =>
      (prevInvoices || []).map((inv) =>
        inv.id === invoiceId ? { ...inv, status: newStatus } : inv
      )
    );
  };

  return (
    <BillingContext.Provider value={{ invoices: invoices || [], addInvoice, updateInvoiceStatus }}>
      {children}
    </BillingContext.Provider>
  );
}