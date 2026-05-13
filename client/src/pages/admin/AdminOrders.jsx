import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function AdminOrders() {
  const { user, API } = useAuth();
  const [orders, setOrders] = useState([]);

  const headers = { Authorization: `Bearer ${user?.token}`, "Content-Type": "application/json" };

  const fetchOrders = () => {
    fetch(`${API}/orders`, { headers }).then((r) => r.json()).then(setOrders);
  };

  useEffect(() => { fetchOrders(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const changeStatus = async (id, status) => {
    await fetch(`${API}/orders/${id}/status`, {
      method: "PUT", headers, body: JSON.stringify({ status }),
    });
    fetchOrders();
  };

  const refund = async (id) => {
    await fetch(`${API}/orders/${id}/refund`, { method: "PUT", headers });
    fetchOrders();
  };

  const cancel = async (id) => {
    await fetch(`${API}/orders/${id}/cancel`, { method: "PUT", headers });
    fetchOrders();
  };

  const statusColors = {
    pending: "#f0ad4e", confirmed: "#5bc0de", shipped: "#5cb85c",
    delivered: "#337ab7", cancelled: "#d9534f", refunded: "#888",
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 24 }}>
      <h2>Manage Orders</h2>
      {orders.map((o) => (
        <div key={o._id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <strong>Order #{o._id.slice(-6)}</strong> by {o.user?.name || o.user?.email}
              <span style={{ marginLeft: 12, padding: "2px 8px", borderRadius: 4, background: statusColors[o.status], color: "#fff", fontSize: 12 }}>{o.status}</span>
            </div>
            <div>
              <select value={o.status} onChange={(e) => changeStatus(o._id, e.target.value)} style={{ padding: 4 }}>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
                <option value="refunded">Refunded</option>
              </select>
              {o.status === "pending" && <button onClick={() => cancel(o._id)} style={{ marginLeft: 8, cursor: "pointer", color: "red" }}>Cancel</button>}
              {o.status === "delivered" && <button onClick={() => refund(o._id)} style={{ marginLeft: 8, cursor: "pointer", color: "purple" }}>Refund</button>}
            </div>
          </div>
          <p style={{ margin: "8px 0", fontSize: 14, color: "#666" }}>
            {new Date(o.createdAt).toLocaleString()} | Total: ${o.total.toFixed(2)} | {o.items.length} items
          </p>
          <p style={{ fontSize: 13, color: "#888" }}>
            Ship to: {o.shippingAddress?.address}, {o.shippingAddress?.city} {o.shippingAddress?.zip}
          </p>
        </div>
      ))}
    </div>
  );
}
