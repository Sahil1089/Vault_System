import { useState, useEffect } from "react";
import * as vault from "../services/vault";
import VaultItemRow from "./VaultItemRow";
import NewItemForm from "./NewItemForm";

import "./VaultPanel.css";
import "./VaultItemRow.css";
import "./NewItemForm.css";

export default function VaultPanel() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const res = await vault.list();
      setItems(res); // res is array of decrypted items
    } catch (err) {
      console.error("Failed to load vault items:", err.message);
    }
  }

  async function addItem(obj) {
    try {
      await vault.create(obj);

      // ❗ load items again so decrypted values appear
      await load();
    } catch (err) {
      console.error("Failed to save vault item:", err.message);
    }
  }

  async function removeItem(id) {
    try {
      await vault.remove(id);

      // ❗ keep only items that don't match id
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      console.error("Failed to delete vault item:", err.message);
    }
  }

  const filtered = items.filter(
    (d) =>
      (d.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (d.username || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="vault-panel">
      <input
        className="search-input"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h4>New Item</h4>
      <NewItemForm onSave={addItem} />

      {filtered.map((it) => (
        <VaultItemRow
          key={it.id}
          item={it}
          onDelete={() => removeItem(it.id)}
        />
      ))}
    </div>
  );
}
