import React, { useState } from 'react';
import { InvoiceProvider } from './context/InvoiceContext'; 

import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import InvoiceForm from './pages/InvoiceForm';
import InvoiceList from './pages/InvoiceList';

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handlePageChange = (tabInput) => {
    if (tabInput === undefined || tabInput === null) return;
    const tabName = String(tabInput).toLowerCase().trim();
    
    if (tabName.includes('dashboard')) {
      setCurrentPage('dashboard');
    } else if (tabName.includes('form') || tabName.includes('create') || tabName.includes('bill')) {
      setCurrentPage('create-invoice');
    } else if (tabName.includes('inventory') || tabName.includes('stock')) {
      setCurrentPage('inventory');
    } else {
      setCurrentPage('invoice-list');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'inventory':
        return <Inventory />;
      case 'create-invoice':
        return <InvoiceForm />;
      case 'invoice-list':
      default:
        return <InvoiceList />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLoginSuccess} onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <DashboardLayout 
      onLogout={handleLogout}
      currentPage={currentPage}
      currentTab={currentPage}
      setCurrentTab={handlePageChange}
      setCurrentPage={handlePageChange}
      setActiveTab={handlePageChange}
      setView={handlePageChange}
    >
      <div style={{ width: '100%', height: '100%' }}>
        {renderPage()}
      </div>
    </DashboardLayout>
  );
}

function App() {
  return (
    <InvoiceProvider>
      <AppContent />
    </InvoiceProvider>
  );
}

export default App;