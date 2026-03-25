import React, { useState } from 'react';

function CounterWithHistory() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([{ action: 'Initial', value: 0 }]);

  const updateCount = (action, newValue) => {
    setCount(newValue);
    setHistory(prev => [...prev, { action, value: newValue }]);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Counter with History</h1>
      <div className="card" style={{ textAlign: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: '3rem', color: '#2c3e50', margin: '20px 0' }}>{count}</h2>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <button className="btn btn-success" onClick={() => updateCount('Increment', count + 1)}>+ Increment</button>
          <button className="btn btn-danger" onClick={() => updateCount('Decrement', count - 1)}>- Decrement</button>
          <button className="btn btn-warning" onClick={() => updateCount('Reset', 0)}>Reset</button>
        </div>
      </div>
      <div className="card">
        <h3 style={{ marginBottom: 10, color: '#2c3e50' }}>History Log</h3>
        <table>
          <thead>
            <tr><th>#</th><th>Action</th><th>Value</th></tr>
          </thead>
          <tbody>
            {history.map((entry, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{entry.action}</td>
                <td>{entry.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CounterWithHistory;
