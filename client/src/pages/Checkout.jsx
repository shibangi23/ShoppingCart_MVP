import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { user, API } = useAuth();
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate("/login");
    try {
      const res = await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${user.token}` },
        body: JSON.stringify({ items, shippingAddress: { address, city, zip } }),
      });
      if (!res.ok) throw new Error((await res.json()).message);
      clearCart();
      navigate("/myorders");
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user) {
    return <div style={{ padding: 24 }}><p>Please <a href="/login">login</a> to checkout.</p></div>;
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 24 }}>
      <h2>Checkout</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <h3>Order Summary</h3>
      {items.map((i) => (
        <div key={i.product} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
          <span>{i.name} x{i.quantity}</span>
          <span>${(i.price * i.quantity).toFixed(2)}</span>
        </div>
      ))}
      <hr />
      <p><strong>Total: ${total.toFixed(2)}</strong></p>
      <form onSubmit={handleSubmit}>
        <h3>Shipping Address</h3>
        <input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required style={{ display: "block", width: "100%", marginBottom: 12, padding: 8 }} />
        <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required style={{ display: "block", width: "100%", marginBottom: 12, padding: 8 }} />
        <input placeholder="ZIP Code" value={zip} onChange={(e) => setZip(e.target.value)} required style={{ display: "block", width: "100%", marginBottom: 12, padding: 8 }} />
        <button type="submit" style={{ padding: "10px 24px", cursor: "pointer", fontSize: 16 }}>Place Order</button>
      </form>
    </div>
  );
}
