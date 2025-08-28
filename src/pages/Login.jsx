import { useState } from 'react';

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Get users from localStorage
  const getUsers = () => {
    try {
      const stored = localStorage.getItem('users');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  // Save users to localStorage
  const saveUsers = (users) => {
    localStorage.setItem('users', JSON.stringify(users));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setError('All fields required');
      return;
    }
    const users = getUsers();
    if (users.find(u => u.username === username)) {
      setError('Username already exists');
      return;
    }
    users.push({ username, email, password });
    saveUsers(users);
    setError('');
    setIsRegister(false);
    alert('Registration successful! Please login.');
    setUsername('');
    setEmail('');
    setPassword('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Username and password required');
      return;
    }
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
      setError('Invalid credentials');
      return;
    }
    localStorage.setItem('currentUser', username);
    setError('');
    if (onLogin) onLogin(username);
  };

  return (
    <div className="login-container">
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      <form onSubmit={isRegister ? handleRegister : handleLogin} className="login-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
        {isRegister && (
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        )}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>
      <div style={{ marginTop: 12 }}>
        {isRegister ? (
          <span>
            Already have an account?{' '}
            <button onClick={() => { setIsRegister(false); setError(''); }} style={{ color: 'blue', background: 'none', border: 'none', cursor: 'pointer' }}>
              Login
            </button>
          </span>
        ) : (
          <span>
            New user?{' '}
            <button onClick={() => { setIsRegister(true); setError(''); }} style={{ color: 'blue', background: 'none', border: 'none', cursor: 'pointer' }}>
              Register
            </button>
          </span>
        )}
      </div>
    </div>
  );
}

export default Login;
