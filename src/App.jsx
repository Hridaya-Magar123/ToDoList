import { useState } from 'react';
import Todo from './components/Todo';
import Login from './pages/Login';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(() => localStorage.getItem('currentUser') || '');

  const [todos, setTodos] = useState(() => {
    try {
      const stored = localStorage.getItem('todos');
      const allTodos = stored ? JSON.parse(stored) : [];
      const user = localStorage.getItem('currentUser');
      return user ? allTodos.filter(todo => todo.username === user) : [];
    } catch (e) {
      console.error('Failed to parse localStorage data', e);
      return [];
    }
  });

  const updateTodos = (newTodos) => {
    setTodos(newTodos);
    const stored = localStorage.getItem('todos');
    let allTodos = [];
    try {
      allTodos = stored ? JSON.parse(stored) : [];
    } catch {}
    const filtered = allTodos.filter(todo => todo.username !== currentUser);
    const merged = [...filtered, ...newTodos];
    localStorage.setItem('todos', JSON.stringify(merged));
  };

  const addTodo = (text, description = '', priority = 'Medium') => {
    const newTodos = [...todos, {
      id: Date.now(),
      text,
      description,
      priority,
      completed: false,
      username: currentUser
    }];
    updateTodos(newTodos);
  };

  const updateTodo = (id, newText, newDescription = '', newPriority = 'Medium') => {
    const newTodos = todos.map(todo =>
      todo.id === id
        ? { ...todo, text: newText, description: newDescription, priority: newPriority }
        : todo
    );
    updateTodos(newTodos);
  };

  const deleteTodo = (id) => {
    const newTodos = todos.filter(todo => todo.id !== id);
    updateTodos(newTodos);
  };

  const toggleTodo = (id) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    updateTodos(newTodos);
  };

  const handleLogin = (username) => {
    setCurrentUser(username);
    try {
      const stored = localStorage.getItem('todos');
      const allTodos = stored ? JSON.parse(stored) : [];
      const sanitized = allTodos.map(todo => ({
        ...todo,
        text: typeof todo.text === 'string' ? todo.text : JSON.stringify(todo.text),
        description: typeof todo.description === 'string' ? todo.description : '',
        priority: typeof todo.priority === 'string' ? todo.priority : 'Medium',
      }));
      setTodos(sanitized.filter(todo => todo.username === username));
    } catch {
      setTodos([]);
    }
  };

  const handleLogout = () => {
    setCurrentUser('');
    localStorage.removeItem('currentUser');
    setTodos([]);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      <div className="todo-header">
        <h1>Todo List</h1>
        <div>
          <span>User: <b>{currentUser}</b></span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <Todo
        todos={todos}
        addTodo={addTodo}
        updateTodo={updateTodo}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
}

export default App;
