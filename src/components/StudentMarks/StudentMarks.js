import React, { useState } from 'react';

const STUDENTS = [
  { id: 1, name: 'Alice Johnson', subject: 'Math', marks: 92 },
  { id: 2, name: 'Bob Smith', subject: 'Science', marks: 78 },
  { id: 3, name: 'Charlie Brown', subject: 'Math', marks: 85 },
  { id: 4, name: 'Diana Lee', subject: 'English', marks: 95 },
  { id: 5, name: 'Ethan Davis', subject: 'Science', marks: 62 },
  { id: 6, name: 'Fiona Wilson', subject: 'English', marks: 88 },
  { id: 7, name: 'George Clark', subject: 'Math', marks: 74 },
  { id: 8, name: 'Hannah Moore', subject: 'Science', marks: 91 },
  { id: 9, name: 'Ian Taylor', subject: 'English', marks: 69 },
  { id: 10, name: 'Julia White', subject: 'Math', marks: 97 },
];

function StudentMarks() {
  const [sortOrder, setSortOrder] = useState('none');
  const [filterSubject, setFilterSubject] = useState('All');

  const subjects = ['All', ...new Set(STUDENTS.map(s => s.subject))];

  let filtered = STUDENTS.filter(s => filterSubject === 'All' || s.subject === filterSubject);

  if (sortOrder === 'asc') filtered = [...filtered].sort((a, b) => a.marks - b.marks);
  else if (sortOrder === 'desc') filtered = [...filtered].sort((a, b) => b.marks - a.marks);

  const getGrade = (marks) => {
    if (marks >= 90) return { grade: 'A', color: '#27ae60' };
    if (marks >= 80) return { grade: 'B', color: '#2ecc71' };
    if (marks >= 70) return { grade: 'C', color: '#f39c12' };
    if (marks >= 60) return { grade: 'D', color: '#e67e22' };
    return { grade: 'F', color: '#e74c3c' };
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Student Marks Table</h1>
      <div className="card" style={{ marginBottom: 20, display: 'flex', gap: 15, flexWrap: 'wrap', alignItems: 'center' }}>
        <div>
          <label style={{ fontSize: '0.85rem', color: '#666', marginRight: 8 }}>Filter by Subject:</label>
          <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
            {subjects.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: '0.85rem', color: '#666', marginRight: 8 }}>Sort by Marks:</label>
          <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
            <option value="none">Default</option>
            <option value="asc">Low → High</option>
            <option value="desc">High → Low</option>
          </select>
        </div>
        <span style={{ marginLeft: 'auto', color: '#999', fontSize: '0.85rem' }}>
          Showing {filtered.length} student(s)
        </span>
      </div>
      <div className="card" style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr><th>#</th><th>Name</th><th>Subject</th><th>Marks</th><th>Grade</th></tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => {
              const { grade, color } = getGrade(s.marks);
              return (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.subject}</td>
                  <td><strong>{s.marks}</strong></td>
                  <td><span style={{ background: color, color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem' }}>{grade}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentMarks;
