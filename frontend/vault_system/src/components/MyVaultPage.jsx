import React, { useEffect, useState } from "react";
import VaultItemRow from "./VaultItemRow";
import "./MyVaultPage.css";

export default function MyVaultPage({ user, masterPassword,msg }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all vault items
useEffect(() => {
  async function fetchItems() {
    try {
      const res = await fetch("http://localhost:5000/api/vault", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();
      setItems(data); // backend sends array directly

    } catch (err) {
      console.error("Failed to fetch vault items:", err);
    }
    setLoading(false);
  }

  fetchItems();
}, []);


  function handleDelete(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleUpdate(updatedItem) {
    setItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
  }

  return (
    <div className="myvault-container">

      <h2 className="myvault-title">My Vault</h2>

      {loading && <p className="loading">Loading vault items…</p>}

      {!loading && items.length === 0 && (
        <p className="no-items">No items stored yet.</p>
      )}

      <div className="vault-list">
        {items.map((item) => (
          <VaultItemRow
            key={item.id}
            item={item}
            onDelete={() => handleDelete(item.id)}
            onUpdate={handleUpdate}
          />
        ))}
      </div>
              

    </div>
  );
}
