import React, { useEffect } from "react";
import "./Sidebar.css";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ user, open, onClose, onLogout }) {
    const navigate = useNavigate();
 function goTo(path) {
    navigate(path);
    onClose();
  }
  // Close sidebar when ESC pressed
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);


  // Disable body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);


  return (
    <>
      {/* SIDEBAR */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        
        {/* Close Button */}
        <button
          className="sidebar-close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        {/* User Info */}
        <div className="sidebar-header">
          <div className="avatar">
            {user?.fullname ? user.fullname[0].toUpperCase() : "U"}
          </div>
          <h3 className="username">{user?.fullname}</h3>
          <p className="email">{user?.email}</p>
        </div>

        {/* Menu */}
          <div className="sidebar-menu">
          <button className="menu-btn" onClick={() => goTo("/dashboard")}>
            Dashboard
          </button>
          <button className="menu-btn" onClick={() => goTo("/vault")}>
            My Vault
          </button>
          <button className="menu-btn" onClick={() => goTo("/settings")}>
            Settings
          </button>
        </div>

        {/* Logout */}
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* OVERLAY */}
      {open && (
        <div
          className="sidebar-overlay show"
          onClick={onClose}
        ></div>
      )}
    </>
  );
}
