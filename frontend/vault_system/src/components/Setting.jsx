import React, { useState, useEffect } from "react";
import "./SettingsPage.css";

export default function SettingsPage({ user }) {
  // Basic settings
  const [theme, setTheme] = useState(localStorage.getItem("vault_theme") || "system");
  const [language, setLanguage] = useState(localStorage.getItem("vault_lang") || "en");
  const [autoLogout, setAutoLogout] = useState(localStorage.getItem("vault_autoLogout") || "10");
  const [clipboardClear, setClipboardClear] = useState(localStorage.getItem("vault_clipboard") || "15");
  const [passwordRevealTime, setPasswordRevealTime] = useState(localStorage.getItem("vault_revealTime") || "10");

  // Advanced
  const [biometric, setBiometric] = useState(localStorage.getItem("vault_bio") === "true");
  const [autoBackup, setAutoBackup] = useState(localStorage.getItem("vault_backup") === "true");

  // Save basic settings
  useEffect(() => {
    localStorage.setItem("vault_theme", theme);
    localStorage.setItem("vault_lang", language);
    localStorage.setItem("vault_autoLogout", autoLogout);
    localStorage.setItem("vault_clipboard", clipboardClear);
    localStorage.setItem("vault_revealTime", passwordRevealTime);
  }, [theme, language, autoLogout, clipboardClear, passwordRevealTime]);

  // Save advanced
  useEffect(() => {
    localStorage.setItem("vault_bio", biometric);
    localStorage.setItem("vault_backup", autoBackup);
  }, [biometric, autoBackup]);

  // EXPORT VAULT (encrypted JSON)
  async function exportVault() {
    try {
      const res = await fetch("http://localhost:5000/api/vault", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      const items = await res.json();

      const blob = new Blob([JSON.stringify(items, null, 2)], {
        type: "application/json",
      });

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "vault-backup.json";
      link.click();
    } catch (err) {
      console.error("Export failed", err);
    }
  }

  // DANGER ZONE: Delete entire vault
  async function deleteAllVault() {
    if (!window.confirm("⚠️ Are you sure? This will delete ALL vault items.")) return;

    await fetch("http://localhost:5000/api/vault/delete-all", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });

    alert("All vault items deleted.");
  }

  // DANGER ZONE: Delete user account
  async function deleteAccount() {
    if (!window.confirm("⚠️ This will delete your account PERMANENTLY.")) return;

    await fetch("http://localhost:5000/api/auth/delete-account", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });

    localStorage.clear();
    window.location.href = "/";
  }

  return (
    <div className="settings-container">
      <h2 className="settings-title">⚙️ Settings</h2>

      {/* BASIC SETTINGS */}
      <div className="settings-section">
        <label className="label">Theme Mode</label>
        <select className="settings-select" value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="system">System</option>
        </select>
      </div>

      <div className="settings-section">
        <label className="label">Language</label>
        <select className="settings-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
        </select>
      </div>

      <div className="settings-section">
        <label className="label">Auto Logout (minutes)</label>
        <input className="settings-input" type="number" min="1" value={autoLogout} onChange={(e) => setAutoLogout(e.target.value)} />
      </div>

      <div className="settings-section">
        <label className="label">Clear Clipboard After (seconds)</label>
        <input className="settings-input" type="number" min="5" value={clipboardClear} onChange={(e) => setClipboardClear(e.target.value)} />
      </div>

      <div className="settings-section">
        <label className="label">Password Reveal Duration</label>
        <input className="settings-input" type="number" min="1" value={passwordRevealTime} onChange={(e) => setPasswordRevealTime(e.target.value)} />
      </div>

      {/* ADVANCED SETTINGS */}
      <h3 className="settings-subtitle">Security & Advanced</h3>

      <div className="settings-section toggle-row">
        <span>Use Biometrics (FaceID / Fingerprint)</span>
        <input type="checkbox" checked={biometric} onChange={(e) => setBiometric(e.target.checked)} />
      </div>

      <div className="settings-section toggle-row">
        <span>Enable Auto Backup</span>
        <input type="checkbox" checked={autoBackup} onChange={(e) => setAutoBackup(e.target.checked)} />
      </div>

      {/* EXPORT */}
      <div className="settings-section">
        <button className="export-btn" onClick={exportVault}>📤 Export Vault</button>
      </div>

      {/* DANGER ZONE */}
      <h3 className="danger-title">⚠️ Danger Zone</h3>

      <button className="danger-btn" onClick={deleteAllVault}>Delete All Vault Items</button>
      <button className="danger-btn" onClick={deleteAccount}>Delete Account Permanently</button>
    </div>
  );
}
