import { useState } from 'react';
import { api } from '../services/api';

export default function Login({ onLogin }) {
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    try {
      await api('/auth/login', 'POST', Object.fromEntries(new FormData(e.target)));
      onLogin();
    } catch (err) { setError(err.message); }
  }
  return (
    <form className="login" onSubmit={submit}>
      <h1>Lead desk</h1>
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required />
      <button>Log in</button>
      <p role="alert">{error}</p>
    </form>
  );
}
