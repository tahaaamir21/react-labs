import React, { useState } from 'react';

function TempConverter() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  const [history, setHistory] = useState([]);

  const handleCelsius = (val) => {
    setCelsius(val);
    if (val !== '') {
      const f = (parseFloat(val) * 9 / 5 + 32).toFixed(2);
      setFahrenheit(f);
    } else {
      setFahrenheit('');
    }
  };

  const handleFahrenheit = (val) => {
    setFahrenheit(val);
    if (val !== '') {
      const c = ((parseFloat(val) - 32) * 5 / 9).toFixed(2);
      setCelsius(c);
    } else {
      setCelsius('');
    }
  };

  const saveToHistory = () => {
    if (celsius === '' || fahrenheit === '') return;
    setHistory(prev => [...prev, { celsius, fahrenheit, time: new Date().toLocaleTimeString() }]);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Temperature Converter</h1>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <label style={{ display: 'block', marginBottom: 5, color: '#666', fontSize: '0.85rem' }}>Celsius</label>
            <input
              type="number"
              value={celsius}
              onChange={e => handleCelsius(e.target.value)}
              style={{ fontSize: '1.5rem', width: 150, textAlign: 'center' }}
            />
          </div>
          <span style={{ fontSize: '2rem', color: '#3498db' }}>⇄</span>
          <div style={{ textAlign: 'center' }}>
            <label style={{ display: 'block', marginBottom: 5, color: '#666', fontSize: '0.85rem' }}>Fahrenheit</label>
            <input
              type="number"
              value={fahrenheit}
              onChange={e => handleFahrenheit(e.target.value)}
              style={{ fontSize: '1.5rem', width: 150, textAlign: 'center' }}
            />
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 15 }}>
          <button className="btn btn-primary" onClick={saveToHistory}>Save to History</button>
        </div>
      </div>
      <div className="card">
        <h3 style={{ marginBottom: 10, color: '#2c3e50' }}>Conversion History</h3>
        {history.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center' }}>No conversions saved yet.</p>
        ) : (
          <table>
            <thead>
              <tr><th>#</th><th>Celsius</th><th>Fahrenheit</th><th>Time</th></tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{h.celsius}°C</td>
                  <td>{h.fahrenheit}°F</td>
                  <td>{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default TempConverter;
