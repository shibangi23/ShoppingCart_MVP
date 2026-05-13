import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Stars({ count = 0 }) {
  const full = Math.floor(count);
  const half = count % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span style={{ color: "#f90", fontSize: 14, letterSpacing: 1 }}>
      {"★".repeat(full)}{half ? "⯪" : ""}{"☆".repeat(empty)}
      <span style={{ color: "#888", fontSize: 12, marginLeft: 4 }}>({count})</span>
    </span>
  );
}

export default function ProductList() {
  const { API } = useAuth();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${API}/products`).then((r) => r.json()).then(setProducts);
  }, [API]);

  const truncate = (s, n) => s?.length > n ? s.slice(0, n) + "…" : s;

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 24px 40px" }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #ddd",
      }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: "#111" }}>Results</h1>
          <p style={{ fontSize: 13, color: "#565959", margin: "4px 0 0" }}>
            1-{products.length} of {products.length} results
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {products.map((p) => (
          <div key={p._id} style={{
            background: "#fff", display: "flex", padding: "16px 16px 20px",
            border: "1px solid #e7e7e7", borderRadius: 4,
            transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
            transform: "scale(1)",
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.02)";
              e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.12)";
              e.currentTarget.style.borderColor = "#bbb";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = "#e7e7e7";
            }}
          >
            <Link to={`/products/${p._id}`} style={{
              flex: "0 0 180px", textDecoration: "none", marginRight: 16,
            }}>
              <div style={{
                width: 180, height: 180, display: "flex",
                alignItems: "center", justifyContent: "center", background: "#fff",
              }}>
                {p.image ? (
                  <img src={p.image} alt={p.name} style={{
                    maxWidth: "100%", maxHeight: "100%", objectFit: "contain",
                  }} />
                ) : (
                  <span style={{ color: "#ccc", fontSize: 13 }}>No image</span>
                )}
              </div>
            </Link>

            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Link to={`/products/${p._id}`} style={{
                textDecoration: "none", color: "#007185", fontSize: 16, lineHeight: "22px",
              }}
                onMouseEnter={(e) => e.target.style.color = "#c7511f"}
                onMouseLeave={(e) => e.target.style.color = "#007185"}
              >
                {truncate(p.name, 70)}
              </Link>

              <Stars count={3 + (p._id.charCodeAt(p._id.length - 1) % 3)} />

              <div style={{ margin: "4px 0" }}>
                <span style={{ fontSize: 13, verticalAlign: "super", marginRight: 1 }}>$</span>
                <span style={{ fontSize: 24, fontWeight: 500 }}>{Math.floor(p.price)}</span>
                <span style={{ fontSize: 13, verticalAlign: "super" }}>
                  .{(p.price % 1).toFixed(2).slice(2)}
                </span>
              </div>

              <p style={{
                fontSize: 12, color: p.stock > 0 ? "#007600" : "#b12704",
                margin: "2px 0 6px", fontWeight: 500,
              }}>
                {p.stock > 0 ? "In Stock" : "Out of Stock"}
              </p>

              <button onClick={(e) => {
                e.preventDefault();
                addToCart({ product: p._id, name: p.name, price: p.price, image: p.image });
              }} style={{
                alignSelf: "flex-start", marginTop: "auto",
                background: "#ffd814", border: "1px solid #fcd200",
                borderRadius: 20, padding: "6px 20px", fontSize: 13,
                cursor: "pointer", fontWeight: 500,
              }}
                onMouseEnter={(e) => e.currentTarget.style.background = "#f7ca00"}
                onMouseLeave={(e) => e.currentTarget.style.background = "#ffd814"}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
