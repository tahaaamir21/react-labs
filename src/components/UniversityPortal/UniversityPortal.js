import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

const INITIAL_STUDENTS = [
  { id: 1, name: 'Alice Johnson', email: 'alice@uni.edu', department: 'Computer Science', gpa: 3.8, year: 'Senior' },
  { id: 2, name: 'Bob Smith', email: 'bob@uni.edu', department: 'Mathematics', gpa: 3.5, year: 'Junior' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@uni.edu', department: 'Physics', gpa: 3.9, year: 'Senior' },
  { id: 4, name: 'Diana Lee', email: 'diana@uni.edu', department: 'Computer Science', gpa: 3.2, year: 'Sophomore' },
  { id: 5, name: 'Ethan Davis', email: 'ethan@uni.edu', department: 'Mathematics', gpa: 3.6, year: 'Junior' },
];

function StudentTable({ students }) {
  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: 15 }}>Student List</h2>
      <div className="card" style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr><th>#</th><th>Name</th><th>Email</th><th>Department</th><th>GPA</th><th>Year</th><th>Action</th></tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td><strong>{s.name}</strong></td>
                <td>{s.email}</td>
                <td>{s.department}</td>
                <td>
                  <span style={{
                    background: s.gpa >= 3.5 ? '#27ae60' : s.gpa >= 3.0 ? '#f39c12' : '#e74c3c',
                    color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem'
                  }}>
                    {s.gpa.toFixed(1)}
                  </span>
                </td>
                <td>{s.year}</td>
                <td>
                  <Link to={`profile/${s.id}`} className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '0.8rem', textDecoration: 'none' }}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AddStudent({ onAdd }) {
  const [form, setForm] = useState({ name: '', email: '', department: 'Computer Science', gpa: '', year: 'Freshman' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.gpa) return;
    onAdd({ ...form, gpa: parseFloat(form.gpa), id: Date.now() });
    setForm({ name: '', email: '', department: 'Computer Science', gpa: '', year: 'Freshman' });
  };

  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: 15 }}>Add New Student</h2>
      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" required />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email *" type="email" required />
          <select name="department" value={form.department} onChange={handleChange}>
            <option>Computer Science</option>
            <option>Mathematics</option>
            <option>Physics</option>
            <option>Chemistry</option>
            <option>Biology</option>
          </select>
          <input name="gpa" value={form.gpa} onChange={handleChange} placeholder="GPA (0-4.0) *" type="number" step="0.1" min="0" max="4" required />
          <select name="year" value={form.year} onChange={handleChange}>
            <option>Freshman</option>
            <option>Sophomore</option>
            <option>Junior</option>
            <option>Senior</option>
          </select>
          <button className="btn btn-success" type="submit">Add Student</button>
        </form>
      </div>
    </div>
  );
}

function ProfileCards({ students }) {
  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: 15 }}>Student Profiles</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 15 }}>
        {students.map(s => (
          <div key={s.id} className="card" style={{ textAlign: 'center', borderTop: '4px solid #607d8b' }}>
            <div style={{
              width: 60, height: 60, borderRadius: '50%', background: '#607d8b',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '1.2rem', fontWeight: 'bold', margin: '0 auto 10px'
            }}>
              {s.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h4 style={{ color: '#2c3e50', margin: '0 0 4px' }}>{s.name}</h4>
            <p style={{ color: '#999', fontSize: '0.85rem', margin: '2px 0' }}>{s.email}</p>
            <p style={{ color: '#666', fontSize: '0.9rem', margin: '2px 0' }}>{s.department}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 10 }}>
              <span style={{ background: '#ecf0f1', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem' }}>GPA: {s.gpa.toFixed(1)}</span>
              <span style={{ background: '#ecf0f1', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem' }}>{s.year}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StudentProfile({ students }) {
  const id = parseInt(window.location.pathname.split('/').pop());
  const student = students.find(s => s.id === id);

  if (!student) return <div className="card"><p>Student not found.</p></div>;

  return (
    <div>
      <Link to="/university" style={{ color: '#607d8b', textDecoration: 'none', fontSize: '0.9rem' }}>← Back to student list</Link>
      <div className="card" style={{ marginTop: 10, textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%', background: '#607d8b',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 auto 15px'
        }}>
          {student.name.split(' ').map(n => n[0]).join('')}
        </div>
        <h2 style={{ color: '#2c3e50', margin: '0 0 5px' }}>{student.name}</h2>
        <p style={{ color: '#999', marginBottom: 20 }}>{student.email}</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <div style={{ background: '#f8f9fa', padding: 15, borderRadius: 8 }}>
            <p style={{ color: '#999', fontSize: '0.85rem', margin: 0 }}>Department</p>
            <strong>{student.department}</strong>
          </div>
          <div style={{ background: '#f8f9fa', padding: 15, borderRadius: 8 }}>
            <p style={{ color: '#999', fontSize: '0.85rem', margin: 0 }}>GPA</p>
            <strong style={{ color: student.gpa >= 3.5 ? '#27ae60' : '#f39c12' }}>{student.gpa.toFixed(1)}</strong>
          </div>
          <div style={{ background: '#f8f9fa', padding: 15, borderRadius: 8 }}>
            <p style={{ color: '#999', fontSize: '0.85rem', margin: 0 }}>Year</p>
            <strong>{student.year}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function UniversityPortal() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const addStudent = (student) => setStudents(prev => [...prev, student]);

  return (
    <div className="page-container">
      <h1 className="page-title">University Portal</h1>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 20 }}>
        <Link to="/university" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Student List</Link>
        <Link to="/university/add" className="btn btn-success" style={{ textDecoration: 'none' }}>Add Student</Link>
        <Link to="/university/profiles" className="btn btn-primary" style={{ textDecoration: 'none' }}>Profile Cards</Link>
      </div>
      <Routes>
        <Route index element={<StudentTable students={students} />} />
        <Route path="add" element={<AddStudent onAdd={addStudent} />} />
        <Route path="profiles" element={<ProfileCards students={students} />} />
        <Route path="profile/:id" element={<StudentProfile students={students} />} />
      </Routes>
    </div>
  );
}

export default UniversityPortal;
