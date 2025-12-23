import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Fix Bug', status: 'todo' },
    { id: 2, text: 'Write Code', status: 'doing' }
  ]);
  const [val, setVal] = useState('');

  const add = () => {
    if (!val) return;
    setTasks([...tasks, { id: Date.now(), text: val, status: 'todo' }]);
    setVal('');
  };

  const move = (id, next) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: next } : t));
  };

  const Col = ({ title, status, next }) => (
    <div className="col">
      <h3>{title}</h3>
      {tasks.filter(t => t.status === status).map(t => (
        <div key={t.id} className="card">
          {t.text}
          {next && <button onClick={() => move(t.id, next)}>→</button>}
        </div>
      ))}
    </div>
  );

  return (
    <div className="app">
      <div className="input-row">
        <input value={val} onChange={(e) => setVal(e.target.value)} />
        <button onClick={add}>Add Task</button>
      </div>
      <div className="board">
        <Col title="To Do" status="todo" next="doing" />
        <Col title="In Progress" status="doing" next="done" />
        <Col title="Done" status="done" />
      </div>
    </div>
  );
}

export default App;