import React, { useState } from "react";
import {Link} from 'react-router-dom';
import Login from "./Login";
import Register from "./Register";
import "./AuthForm.css"; // styles covered below

export default function AuthForm({ onAuthSuccess }) {
  const [mode, setMode] = useState("login"); // "login" or "signup"

  return (
    <div className="auth-card">
      <h2>{mode === "login" ? "Login Form" : "Signup Form"}</h2>

      <div className="tabs">
        <button
          className={mode === "login" ? "active" : ""}
          onClick={() => setMode("login")}
        >
          Login
        </button>
        <button
          className={mode === "signup" ? "active" : ""}
          onClick={() => setMode("signup")}
        >
          Signup
        </button>
      </div>

      {mode === "login" ? (
        <Login onLogin={onAuthSuccess} />
      ) : (
        <Register onRegister={onAuthSuccess} />
      )}

      <div className="toggle-text">
        {mode === "login" ? (
          <>
          <Link style={{color:"aqua"}}   to={'/reset'}>reset password</Link>
          <br />
            Not a member?{" "}
            <span onClick={() => setMode("signup")}>Signup now</span>
          </>
        ) : (
          <>
            Already registered?{" "}
            <span onClick={() => setMode("login")}>Login here</span>
          </>
        )}
      </div>
    </div>
  );
}
