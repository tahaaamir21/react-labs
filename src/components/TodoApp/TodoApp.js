import React, { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  const toggleDone = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Simple Todo App</h1>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
            placeholder="Add a new todo..."
            style={{ flex: 1 }}
          />
          <button className="btn btn-primary" onClick={addTodo}>Add</button>
        </div>
      </div>
      <div className="card">
        {todos.length === 0 && <p style={{ color: '#999', textAlign: 'center' }}>No todos yet. Add one above!</p>}
        {todos.map(todo => (
          <div key={todo.id} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 0', borderBottom: '1px solid #eee'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input type="checkbox" checked={todo.done} onChange={() => toggleDone(todo.id)} />
              <span style={{ textDecoration: todo.done ? 'line-through' : 'none', color: todo.done ? '#999' : '#333' }}>
                {todo.text}
              </span>
            </div>
            <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '0.8rem' }} onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoApp;
