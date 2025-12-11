


import React, { useState } from "react";
import "./VaultItemRow.css";

export default function VaultItemRow({ item, onDelete, onUpdate }) {
  const [showPassword, setShowPassword] = useState(false);

  const copyPassword = async () => {
    if (!item.password) return;

    try {
      await navigator.clipboard.writeText(item.password);
      setTimeout(async () => {
        try {
          await navigator.clipboard.writeText("");
        } catch {}
      }, 15000);
    } catch (err) {
      console.error("Failed to copy password:", err);
    }
  };

  return (
    <div className="vault-item-row">
      <div className="item-header"> 
        <div className="item-info">
          <strong>{item.title}</strong>
          {item.username && <div>{item.username}</div>}
          {showPassword && item.password && (
            <div className="item-password ">{item.password}</div>
          )}
        </div>

        <div className="item-buttons">
          {item.password && (
            <>
              <button onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide password" : "View password"}
              </button>

              <button onClick={copyPassword}>Copy Password</button>

              <button onClick={() => onUpdate(item)}>
                Update
              </button>
            </>
          )}

          <button onClick={onDelete}>Delete</button>
        </div>
      </div>

      {item.url && <div className="item-url">{item.url}</div>}
      {item.notes && <div className="item-notes">{item.notes}</div>}
    </div>
  );
}
