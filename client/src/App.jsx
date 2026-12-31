import { useState } from 'react';
import Dashboard from './Dashboard';
import './App.css';

const API = 'http://localhost:5000/api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  // keeps the form values up to date as you type
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // sends the form to the backend
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API}/auth/${isSignup ? 'signup' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      localStorage.setItem('token', data.token);
      setToken(data.token);
    } catch {
      setError('Cannot reach the server');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

   if (token) {
    return <Dashboard token={token} logout={logout} />;
  }

  return (
    <main>
      <h1>SilentFail</h1>
      <form onSubmit={submit}>
        {isSignup && <input name="name" placeholder="Name" onChange={change} required />}
        <input name="email" type="email" placeholder="Email" onChange={change} required />
        <input name="password" type="password" placeholder="Password" onChange={change} required />
        <button>{isSignup ? 'Sign up' : 'Log in'}</button>
      </form>
      {error && <p>{error}</p>}
      <button onClick={() => { setIsSignup(!isSignup); setError(''); }}>
        {isSignup ? 'I have an account' : 'Create an account'}
      </button>
    </main>
  );
}