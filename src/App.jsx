import React, { useState } from 'react';
import { BillingProvider } from './context/BillingContext';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import InvoiceForm from './pages/InvoiceForm';
import InvoiceList from './pages/InvoiceList';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderActiveScreen = () => {
    switch (currentTab) {
      case 'dashboard': return <Dashboard />;
      case 'inventory': return <Inventory />;
      case 'customers': return <Customers />;
      case 'invoice-form': return <InvoiceForm />;
      case 'invoice-list': return <InvoiceList />;
      default: return <Dashboard />;
    }
  };

  return (
    <BillingProvider>
      <DashboardLayout currentTab={currentTab} setCurrentTab={setCurrentTab}>
        {renderActiveScreen()}
      </DashboardLayout>
    </BillingProvider>
  );
}