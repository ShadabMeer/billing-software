import React from 'react';

export default function DashboardLayout({ children, currentTab, setCurrentTab, onLogout }) {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      
      <div style={{ width: '200px', backgroundColor: '#0066ff', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'between', padding: '20px' }}>
        
        <div style={{ flexGrow: 1 }}>
          <h3 style={{ marginBottom: '30px' }}>Pioneer Foundation Engineering Pvt.Ltd.</h3>
          
          <div 
            onClick={() => setCurrentTab('dashboard')} 
            style={{ padding: '40px', cursor: 'pointer', backgroundColor: currentTab === 'dashboard' ? '#0052cc' : 'transparent', borderRadius: '4px', marginBottom: '10px' }}
          >
            🏪 Dashboard
          </div>
          <div 
            onClick={() => setCurrentTab('invoice-form')} 
            style={{ padding: '30px', cursor: 'pointer', backgroundColor: currentTab === 'invoice-form' ? '#0052cc' : 'transparent', borderRadius: '4px', marginBottom: '10px' }}
          >
            ➕ Create Bill
          </div>
          <div 
            onClick={() => setCurrentTab('invoice-list')} 
            style={{ padding: '30px', cursor: 'pointer', backgroundColor: currentTab === 'invoice-list' ? '#0052cc' : 'transparent', borderRadius: '4px', marginBottom: '10px' }}
          >
            📄 Bill History
          </div>
         
         
        </div>

        <div 
          onClick={onLogout} 
          style={{ 
            padding: '10px', 
            cursor: 'pointer', 
            backgroundColor: '#ff3333', 
            borderRadius: '4px', 
            textAlign: 'center', 
            fontWeight: 'bold',
            marginTop: 'auto' 
          }}
        >
          🚪 Logout
        </div>

      </div>

      <div style={{ flexGrow: 1, padding: '20px', backgroundColor: '#f5f7fb', overflowY: 'auto' }}>
        {children}
      </div>

    </div>
  );
}