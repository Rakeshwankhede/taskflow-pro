import { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiTrash2, FiEdit3, FiCheck, FiPlus } from 'react-icons/fi';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // Load from LocalStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos'));
    const savedTheme = JSON.parse(localStorage.getItem('darkMode'));
    if (savedTodos) setTodos(savedTodos);
    if (savedTheme !== null) setDarkMode(savedTheme);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [todos, darkMode]);

  const addTodo = () => {
    if (input.trim() !== '') {
      setTodos([...todos, { 
        id: Date.now(), 
        text: input, 
        done: false,
        createdAt: new Date().toLocaleDateString('en-IN')
      }]);
      setInput('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() !== '') {
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, text: editText } : todo
      ));
    }
    setEditingId(null);
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.done));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.done;
    if (filter === 'completed') return todo.done;
    return true;
  });

  const completedCount = todos.filter(t => t.done).length;
  const activeCount = todos.length - completedCount;

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <div className="container">
        <header>
          <div>
            <h1>TaskFlow Pro</h1>
            <p className="subtitle">Get things done, professionally</p>
          </div>
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </header>

        <div className="input-section">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add a new task..."
          />
          <button className="add-btn" onClick={addTodo}>
            <FiPlus /> Add
          </button>
        </div>

        <div className="stats">
          <span className="stat-item">
            <strong>{activeCount}</strong> Active
          </span>
          <span className="stat-item">
            <strong>{completedCount}</strong> Done
          </span>
          <span className="stat-item">
            <strong>{todos.length}</strong> Total
          </span>
        </div>

        <div className="filters">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            All Tasks
          </button>
          <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>
            Active
          </button>
          <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>
            Completed
          </button>
          {completedCount > 0 && (
            <button className="clear-btn" onClick={clearCompleted}>
              Clear Completed
            </button>
          )}
        </div>

        <ul className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty">
              <p>🎯 No tasks here</p>
              <span>Add your first task above to get started</span>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <li key={todo.id} className={todo.done ? 'done' : ''}>
                {editingId === todo.id ? (
                  <div className="edit-mode">
                    <input 
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                      autoFocus
                    />
                    <button onClick={() => saveEdit(todo.id)}><FiCheck /></button>
                  </div>
                ) : (
                  <>
                    <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
                      <div className="checkbox">{todo.done && <FiCheck />}</div>
                      <div className="todo-info">
                        <p className="todo-text">{todo.text}</p>
                        <span className="todo-date">{todo.createdAt}</span>
                      </div>
                    </div>
                    <div className="actions">
                      <button onClick={() => startEdit(todo)} title="Edit"><FiEdit3 /></button>
                      <button onClick={() => deleteTodo(todo.id)} title="Delete"><FiTrash2 /></button>
                    </div>
                  </>
                )}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;