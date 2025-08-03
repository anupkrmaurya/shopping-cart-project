import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ setToken }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await axios.post('http://localhost:8080/users/login', { username, password });
      setToken(res.data.token);
    } catch {
      setErr('Invalid username/password');
    }
  };

  const handleSignup = async () => {
    setErr('');
    if (!username || !password) {
      setErr('Username and password are required');
      return;
    }
    try {
      await axios.post('http://localhost:8080/users', { username, password });
      window.alert('Signup successful! Please login now.');
      setUsername('');
      setPassword('');
    } catch {
      setErr('Signup failed: username may already exist');
    }
  };

  return (
    <form onSubmit={handleLogin} style={{ marginTop: 20 }}>
      <h2>Login</h2>
      <input
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
        autoFocus
        placeholder="Username"
        style={{ width: '100%', marginBottom: 10, padding: 8 }}
      />
      <input
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        type="password"
        placeholder="Password"
        style={{ width: '100%', marginBottom: 10, padding: 8 }}
      />
      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" style={{ flex: 1 }}>Login</button>
        <button type="button" onClick={handleSignup} style={{ flex: 1 }}>Signup</button>
      </div>
      {err && <p style={{ color: 'red', marginTop: 10 }}>{err}</p>}
    </form>
  );
}
