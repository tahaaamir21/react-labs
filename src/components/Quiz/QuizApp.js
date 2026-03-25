import React, { useState } from 'react';

const QUESTIONS = [
  { q: 'What hook is used for state in React?', options: ['useEffect', 'useState', 'useRef', 'useMemo'], answer: 1 },
  { q: 'JSX stands for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON Extra', 'JavaScript XHR'], answer: 0 },
  { q: 'Which company developed React?', options: ['Google', 'Apple', 'Facebook', 'Microsoft'], answer: 2 },
  { q: 'What is the virtual DOM?', options: ['A browser API', 'A lightweight copy of the real DOM', 'A CSS framework', 'A database'], answer: 1 },
  { q: 'Which method is used to render React content?', options: ['React.render()', 'ReactDOM.createRoot()', 'React.display()', 'React.show()'], answer: 1 },
];

function QuizApp() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(Array(QUESTIONS.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (optionIndex) => {
    const newSelected = [...selected];
    newSelected[current] = optionIndex;
    setSelected(newSelected);
  };

  const score = selected.reduce((acc, sel, i) => acc + (sel === QUESTIONS[i].answer ? 1 : 0), 0);

  if (showResult) {
    return (
      <div className="page-container">
        <h1 className="page-title">Quiz Results</h1>
        <div className="card" style={{ textAlign: 'center', padding: 30 }}>
          <h2 style={{ fontSize: '3rem', color: score >= 3 ? '#27ae60' : '#e74c3c' }}>{score}/{QUESTIONS.length}</h2>
          <p style={{ color: '#666', marginBottom: 20 }}>{score >= 4 ? 'Excellent!' : score >= 3 ? 'Good job!' : 'Keep practicing!'}</p>
          <button className="btn btn-primary" onClick={() => { setCurrent(0); setSelected(Array(QUESTIONS.length).fill(null)); setShowResult(false); }}>
            Retry Quiz
          </button>
        </div>
        <div className="card" style={{ marginTop: 20 }}>
          {QUESTIONS.map((q, i) => (
            <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
              <p><strong>Q{i + 1}:</strong> {q.q}</p>
              <p style={{ color: selected[i] === q.answer ? '#27ae60' : '#e74c3c', fontSize: '0.9rem' }}>
                Your answer: {q.options[selected[i]] || 'Not answered'} {selected[i] === q.answer ? '✓' : `✗ (Correct: ${q.options[q.answer]})`}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const question = QUESTIONS[current];

  return (
    <div className="page-container">
      <h1 className="page-title">Quiz Application</h1>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 15 }}>
          <span style={{ color: '#999' }}>Question {current + 1} of {QUESTIONS.length}</span>
          <span style={{ color: '#3498db' }}>Score so far: {score}</span>
        </div>
        <div style={{ background: '#f8f9fa', borderRadius: 8, padding: 20, marginBottom: 20 }}>
          <h3 style={{ color: '#2c3e50' }}>{question.q}</h3>
        </div>
        <div style={{ display: 'grid', gap: 10 }}>
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              style={{
                padding: '12px 16px',
                border: selected[current] === i ? '2px solid #3498db' : '2px solid #eee',
                borderRadius: 8,
                background: selected[current] === i ? '#ebf5fb' : '#fff',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '0.95rem'
              }}
            >
              {String.fromCharCode(65 + i)}. {opt}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
          <button className="btn btn-secondary" disabled={current === 0} onClick={() => setCurrent(current - 1)}>Previous</button>
          {current < QUESTIONS.length - 1 ? (
            <button className="btn btn-primary" onClick={() => setCurrent(current + 1)}>Next</button>
          ) : (
            <button className="btn btn-success" onClick={() => setShowResult(true)}>Submit Quiz</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizApp;
