import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function MyOrders() {
  const { user, API } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    fetch(`${API}/orders/myorders`, {
      headers: { Authorization: `Bearer ${user.token}` },
    }).then((r) => r.json()).then(setOrders);
  }, [API, user]);

  if (!user) return <div style={{ padding: 24 }}><p>Please login to view orders.</p></div>;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <h2>My Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((o) => (
        <div key={o._id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, marginBottom: 12 }}>
          <p><strong>Order #{o._id.slice(-6)}</strong> — Status: <strong>{o.status}</strong></p>
          <p>{new Date(o.createdAt).toLocaleDateString()} | Total: ${o.total.toFixed(2)}</p>
          <ul>
            {o.items.map((i, idx) => (
              <li key={idx}>{i.name} x{i.quantity} — ${(i.price * i.quantity).toFixed(2)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
