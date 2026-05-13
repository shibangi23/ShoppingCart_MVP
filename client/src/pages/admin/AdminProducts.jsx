import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function AdminProducts() {
  const { user, API } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "", image: "", category: "", stock: "" });
  const [editing, setEditing] = useState(null);

  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${user?.token}` };

  const fetchProducts = () => {
    fetch(`${API}/products`).then((r) => r.json()).then(setProducts);
  };

  useEffect(() => { fetchProducts(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = { ...form, price: Number(form.price), stock: Number(form.stock) };
    const url = editing ? `${API}/products/${editing}` : `${API}/products`;
    const method = editing ? "PUT" : "POST";
    const res = await fetch(url, { method, headers, body: JSON.stringify(body) });
    if (res.ok) {
      setForm({ name: "", description: "", price: "", image: "", category: "", stock: "" });
      setEditing(null);
      fetchProducts();
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete product?")) return;
    await fetch(`${API}/products/${id}`, { method: "DELETE", headers });
    fetchProducts();
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, description: p.description, price: p.price, image: p.image || "", category: p.category || "", stock: p.stock });
    setEditing(p._id);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <h2>Manage Products</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8, marginBottom: 24, border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={{ padding: 8 }} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required style={{ padding: 8 }} />
        <div style={{ display: "flex", gap: 8 }}>
          <input placeholder="Price" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required style={{ flex: 1, padding: 8 }} />
          <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required style={{ flex: 1, padding: 8 }} />
        </div>
        <input placeholder="Image URL (optional)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} style={{ padding: 8 }} />
        <input placeholder="Category (optional)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={{ padding: 8 }} />
        <button type="submit" style={{ padding: 8, cursor: "pointer" }}>{editing ? "Update" : "Create"} Product</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setForm({ name: "", description: "", price: "", image: "", category: "", stock: "" }); }} style={{ padding: 8, cursor: "pointer" }}>Cancel</button>}
      </form>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={{ textAlign: "left", padding: 8 }}>Name</th>
            <th style={{ textAlign: "left", padding: 8 }}>Price</th>
            <th style={{ textAlign: "left", padding: 8 }}>Stock</th>
            <th style={{ padding: 8 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: 8 }}>{p.name}</td>
              <td style={{ padding: 8 }}>${p.price}</td>
              <td style={{ padding: 8 }}>{p.stock}</td>
              <td style={{ padding: 8 }}>
                <button onClick={() => handleEdit(p)} style={{ marginRight: 8, cursor: "pointer" }}>Edit</button>
                <button onClick={() => handleDelete(p._id)} style={{ cursor: "pointer", color: "red" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
