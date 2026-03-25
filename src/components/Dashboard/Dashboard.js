import React, { useState } from 'react';

function Profile() {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#3498db', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', fontWeight: 'bold' }}>
          JD
        </div>
        <div>
          <h3 style={{ color: '#2c3e50', margin: 0 }}>John Doe</h3>
          <p style={{ color: '#999', margin: '4px 0' }}>john.doe@example.com</p>
          <span style={{ background: '#2ecc71', color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem' }}>Premium</span>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{ background: '#f8f9fa', padding: 15, borderRadius: 8 }}>
          <p style={{ color: '#999', fontSize: '0.85rem', margin: 0 }}>Member Since</p>
          <strong>Jan 2024</strong>
        </div>
        <div style={{ background: '#f8f9fa', padding: 15, borderRadius: 8 }}>
          <p style={{ color: '#999', fontSize: '0.85rem', margin: 0 }}>Total Orders</p>
          <strong>24</strong>
        </div>
      </div>
    </div>
  );
}

function Settings() {
  const [settings, setSettings] = useState({ notifications: true, darkMode: false, language: 'English' });
  return (
    <div className="card">
      <h3 style={{ color: '#2c3e50', marginBottom: 15 }}>Settings</h3>
      <div style={{ display: 'grid', gap: 15 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Email Notifications</span>
          <label style={{ position: 'relative', display: 'inline-block', width: 48, height: 26 }}>
            <input type="checkbox" checked={settings.notifications} onChange={() => setSettings({ ...settings, notifications: !settings.notifications })}
              style={{ opacity: 0, width: 0, height: 0 }} />
            <span style={{
              position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
              background: settings.notifications ? '#2ecc71' : '#ccc', borderRadius: 26, transition: '0.3s'
            }}>
              <span style={{
                position: 'absolute', height: 20, width: 20, left: settings.notifications ? 24 : 3, bottom: 3,
                background: '#fff', borderRadius: '50%', transition: '0.3s'
              }} />
            </span>
          </label>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Dark Mode</span>
          <label style={{ position: 'relative', display: 'inline-block', width: 48, height: 26 }}>
            <input type="checkbox" checked={settings.darkMode} onChange={() => setSettings({ ...settings, darkMode: !settings.darkMode })}
              style={{ opacity: 0, width: 0, height: 0 }} />
            <span style={{
              position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
              background: settings.darkMode ? '#2ecc71' : '#ccc', borderRadius: 26, transition: '0.3s'
            }}>
              <span style={{
                position: 'absolute', height: 20, width: 20, left: settings.darkMode ? 24 : 3, bottom: 3,
                background: '#fff', borderRadius: '50%', transition: '0.3s'
              }} />
            </span>
          </label>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Language</span>
          <select value={settings.language} onChange={e => setSettings({ ...settings, language: e.target.value })}>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function Orders() {
  const orders = [
    { id: 'ORD-001', date: '2024-12-01', items: 3, total: 89.97, status: 'Delivered' },
    { id: 'ORD-002', date: '2024-12-15', items: 1, total: 29.99, status: 'Shipped' },
    { id: 'ORD-003', date: '2025-01-02', items: 5, total: 154.50, status: 'Processing' },
    { id: 'ORD-004', date: '2025-01-10', items: 2, total: 45.00, status: 'Delivered' },
  ];

  const statusColors = { Delivered: '#27ae60', Shipped: '#3498db', Processing: '#f39c12' };

  return (
    <div className="card" style={{ overflowX: 'auto' }}>
      <h3 style={{ color: '#2c3e50', marginBottom: 15 }}>Order History</h3>
      <table>
        <thead>
          <tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td><strong>{o.id}</strong></td>
              <td>{o.date}</td>
              <td>{o.items}</td>
              <td>${o.total.toFixed(2)}</td>
              <td><span style={{ background: statusColors[o.status], color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem' }}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { key: 'profile', label: 'Profile' },
    { key: 'settings', label: 'Settings' },
    { key: 'orders', label: 'Orders' },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard with Tabs</h1>
      <div style={{ display: 'flex', gap: 0, marginBottom: 20 }}>
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '10px 24px',
              border: 'none',
              borderBottom: activeTab === tab.key ? '3px solid #3498db' : '3px solid transparent',
              background: activeTab === tab.key ? '#fff' : '#f8f9fa',
              color: activeTab === tab.key ? '#3498db' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === tab.key ? 'bold' : 'normal',
              fontSize: '0.95rem'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab === 'profile' && <Profile />}
      {activeTab === 'settings' && <Settings />}
      {activeTab === 'orders' && <Orders />}
    </div>
  );
}

export default Dashboard;
