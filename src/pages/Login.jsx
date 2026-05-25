import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      onLogin();
    } else {
      setError('Wrong Username or Password!');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLoginSubmit} style={styles.form}>
        <h2 style={styles.title}> Pioneer Foundation Engineering Pvt.Ltd.</h2>
        
        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.inputGroup}>
          <label style={styles.label}>Username</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
            style={styles.input} 
            placeholder="Enter username"
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={styles.input} 
            placeholder="Enter password"
          />
        </div>

        <button type="submit" style={styles.btn}>Login</button>
      </form>
    </div>
  );
}

const styles = {

  container: { 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
     backgroundColor: '#f5f7fb', 
     fontFamily: 'sans-serif'
   },

  form: { 
    backgroundColor: '#fff',
     padding: '40px', 
     borderRadius: '8px', 
     boxShadow: '0 4px 15px rgba(0,0,0,0.08)', 
     width: '100%', maxWidth: '400px' },
     title: { textAlign: 'center', marginBottom: '25px',
     color: '#333' 
    },

  error: { 
    color: '#dc3545',
    backgroundColor: '#fff0f0', 
    padding: '10px', 
    borderRadius: '4px', 
    fontSize: '14px', 
    textAlign: 'center', 
    fontWeight: 'bold' 
  },

  inputGroup: { 
    marginBottom: '20px', 
    display: 'flex', 
    flexDirection: 'column' },

  label: {
     marginBottom: '6px', 
     fontSize: '14px', 
     fontWeight: 'bold', 
     color: '#555' 
    },

  input: { 
    padding: '12px', 
    borderRadius: '4px', 
    border: '1px solid #ccc', 
    fontSize: '15px' 
  },

  btn: { 
    width: '100%', 
    padding: '12px', 
    backgroundColor: '#0066ff', 
    color: '#fff', border: 'none',
    borderRadius: '4px', 
    fontSize: '16px', 
    fontWeight: 'bold', 
    cursor: 'pointer', 
    marginTop: '10px' 
  },
};

