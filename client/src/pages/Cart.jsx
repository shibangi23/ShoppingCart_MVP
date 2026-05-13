import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { items, removeFromCart, updateQty, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) return <div style={{ padding: 24 }}><h2>Cart</h2><p>Your cart is empty.</p></div>;

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 24 }}>
      <h2>Cart</h2>
      {items.map((item) => (
        <div key={item.product} style={{ display: "flex", gap: 16, alignItems: "center", borderBottom: "1px solid #ddd", padding: "12px 0" }}>
          <div style={{ flex: 1 }}>{item.name}</div>
          <div>${item.price}</div>
          <input type="number" min="1" value={item.quantity} onChange={(e) => updateQty(item.product, Math.max(1, Number(e.target.value)))} style={{ width: 60, padding: 4 }} />
          <div>${(item.price * item.quantity).toFixed(2)}</div>
          <button onClick={() => removeFromCart(item.product)} style={{ cursor: "pointer", background: "none", border: "none", color: "red" }}>Remove</button>
        </div>
      ))}
      <div style={{ textAlign: "right", marginTop: 16 }}>
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>
      <button onClick={() => navigate("/checkout")} style={{ marginTop: 12, padding: "10px 24px", cursor: "pointer", fontSize: 16 }}>
        Proceed to Checkout
      </button>
    </div>
  );
}
