import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 24 }}>
      <h2>Admin Dashboard</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
        <Link to="/admin/products" style={{ padding: 12, background: "#f5f5f5", borderRadius: 8, textDecoration: "none", color: "#333" }}>
          Manage Products
        </Link>
        <Link to="/admin/orders" style={{ padding: 12, background: "#f5f5f5", borderRadius: 8, textDecoration: "none", color: "#333" }}>
          Manage Orders
        </Link>
      </div>
    </div>
  );
}
