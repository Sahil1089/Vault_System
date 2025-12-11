import { deriveKey } from "./crypto";
import { CgProfile } from "react-icons/cg";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import React, { useState, useEffect } from "react";
import AuthForm from "./components/AuthForm";
import VaultPanel from "./components/Vaultpanel";
import MyVaultPage from "./components/MyVaultPage";
import sodium from "libsodium-wrappers";
import Sidebar from "./components/Sidebar";
import "./App.css";
import SettingsPage from "./components/Setting";
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [masterPassword, setMasterPassword] = useState(null);

  // load sodium
  useEffect(() => {
    (async () => {
      await sodium.ready;
      console.log("Sodium ready");
    })();
  }, []);

  function toggleSidebar() {
    setSidebarOpen((s) => !s);
  }
  function closeSidebar() {
    setSidebarOpen(false);
  }

  // logout
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("kdfSalt");
    setUser(null);
    setMasterPassword(null);
    window.location.href = "/";
  }

  // auth success
  async function handleAuth(u, password) {
    const salt = u.kdfSalt || localStorage.getItem("kdfSalt");
    const derivedKey = deriveKey(password, salt);
    setUser(u);
    setMasterPassword(derivedKey);

  }

  // if not logged in → only show AuthForm
  if (!user) {
    return (
      <Router>
        <AuthForm onAuthSuccess={handleAuth} />
      </Router>
    );
  }

  return (
    <Router>
      {/* NAV AREA */}
      <div className="nav">
        <button className="profile-toggle-btn" onClick={toggleSidebar}>
          <CgProfile size={32} />
        </button>

        <Sidebar
          user={user}
          open={sidebarOpen}
          onClose={closeSidebar}
          onLogout={logout}
        />

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      

      {/* REAL ROUTES */}
      <Routes>
        <Route
          path="/"
          element={<VaultPanel user={user}   masterPassword={masterPassword} />}
        />
        <Route
          path="/vault"
          element={<MyVaultPage user={user} masterPassword={masterPassword} />}
        />
        <Route path="/settings" element={<SettingsPage/>} />

        {/* default redirect */}
        <Route path="*" element={<Navigate to="/" 
        />} />
      </Routes>
    </Router>
  );
}
