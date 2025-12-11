import React, { useState } from 'react';
import { login } from '../services/api'; // Updated i

import './AuthForm.css'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      const res = await login(email, password);

      if (!res.token) throw new Error(res.error || "Login failed");

      // store token securely
      localStorage.setItem("token", res.token);

      // pass user + password back to parent App
      onLogin(res.user, password);

    } catch (error) {
      setErr(error.message || "Login failed");
    }

    setLoading(false);
  }

  return (
    <form className="auth-box" onSubmit={submit}>
      <h3>Login</h3>

      {err && <div className="error">{err}</div>}

      <input
        type="email"
        placeholder="Email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="auth-input"
      />

      <input
        type="password"
        placeholder="Password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="auth-input"
      />

      <button disabled={loading} className="submit-button">
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
