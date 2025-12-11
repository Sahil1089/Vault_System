import React, { useState } from 'react';
import { auth } from '../services/api'; // make sure this matches your API service

export default function Register({ onRegister }) {
  const [email, setEmail] = useState('');
    const [fullname, setfullname] = useState('');

  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      const res = await auth.register(email, password,fullname);

      if (!res.token) throw new Error(res.error || "Registration failed");

      // store token securely
      localStorage.setItem("token", res.token);

      // store kdfSalt if present
      if (res.user?.kdfSalt) {
        localStorage.setItem("kdfSalt", res.user.kdfSalt);
      }

      // pass user + password back to parent
      onRegister(res.user,password);

    } catch (error) {
      setErr(error.message || "Registration failed");
    }

    setLoading(false);
  }

  return (
    <form className="auth-box" onSubmit={submit}>
      <h3>Register</h3>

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
        type="text"
        placeholder="fullname"
        required
        value={fullname}
        onChange={(e) => setfullname(e.target.value)}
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

      <button disabled={loading} className="auth-btn">
        {loading ? "Registering..." : "Register"}
      </button>
    </form>
  );
}
