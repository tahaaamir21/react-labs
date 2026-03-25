import React, { useState } from 'react';

function UserRegistration() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setUsers([...users, { ...form, id: Date.now() }]);
    setForm({ name: '', email: '', phone: '', role: '' });
  };

  return (
    <div className="page-container">
      <h1 className="page-title">User Registration + Display Cards</h1>
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 15, color: '#2c3e50' }}>Register New User</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" required />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email *" type="email" required />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
          <input name="role" value={form.role} onChange={handleChange} placeholder="Role (e.g. Developer)" />
          <button className="btn btn-success" type="submit" style={{ gridColumn: 'span 2' }}>Register User</button>
        </form>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 15 }}>
        {users.map(user => (
          <div key={user.id} className="card" style={{ borderTop: '4px solid #f1c40f' }}>
            <h4 style={{ color: '#2c3e50', marginBottom: 8 }}>{user.name}</h4>
            <p style={{ color: '#666', fontSize: '0.9rem', margin: '4px 0' }}>{user.email}</p>
            {user.phone && <p style={{ color: '#666', fontSize: '0.9rem', margin: '4px 0' }}>{user.phone}</p>}
            {user.role && <span style={{ background: '#f1c40f', color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem' }}>{user.role}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserRegistration;
