import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Stars({ count = 0, size = 14 }) {
  const full = Math.floor(count);
  const half = count % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span style={{ color: "#f90", fontSize: size, letterSpacing: 2 }}>
      {"★".repeat(full)}{half ? "⯪" : ""}{"☆".repeat(empty)}
    </span>
  );
}

const specs = [
  { label: "Brand", value: "Shop Premium" },
  { label: "Model Year", value: "2025" },
  { label: "SKU", value: "SP-" },
  { label: "Weight", value: "0.8 kg" },
  { label: "Dimensions", value: "25 × 15 × 8 cm" },
  { label: "Material", value: "Premium Quality" },
  { label: "Warranty", value: "1 Year" },
  { label: "Country of Origin", value: "India" },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { API } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`${API}/products/${id}`).then((r) => r.json()).then(setProduct);
    window.scrollTo(0, 0);
  }, [API, id]);

  if (!product) {
    return (
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: 80, textAlign: "center", color: "#888" }}>
        Loading…
      </div>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addToCart({ product: product._id, name: product.name, price: product.price, image: product.image });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const stars = 3 + (product._id?.charCodeAt(product._id.length - 1) % 3);
  const skuSuffix = product._id?.slice(-4).toUpperCase() || "0000";

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 60px" }}>

      <div style={{ fontSize: 13, color: "#565959", marginBottom: 16 }}>
        <Link to="/" style={{ color: "#565959", textDecoration: "none" }} onMouseEnter={(e) => e.target.style.color = "#c7511f"} onMouseLeave={(e) => e.target.style.color = "#565959"}>Home</Link>
        <span style={{ margin: "0 6px" }}>›</span>
        <Link to="/products" style={{ color: "#565959", textDecoration: "none" }} onMouseEnter={(e) => e.target.style.color = "#c7511f"} onMouseLeave={(e) => e.target.style.color = "#565959"}>Products</Link>
        <span style={{ margin: "0 6px" }}>›</span>
        <span style={{ color: "#111" }}>{product.name}</span>
      </div>

      <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>

        <div style={{ flex: "0 0 420px", maxWidth: "100%" }}>
          <div style={{
            border: "1px solid #e7e7e7", borderRadius: 4, padding: 20,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "#fff", marginBottom: 12,
          }}>
            {product.image ? (
              <img src={product.image} alt={product.name} style={{
                maxWidth: "100%", maxHeight: 380, objectFit: "contain",
              }} />
            ) : (
              <div style={{ width: 380, height: 380, background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", color: "#ccc" }}>No image</div>
            )}
          </div>
        </div>

        <div style={{ flex: "1 1 340px", minWidth: 260 }}>
          <h1 style={{ fontSize: 22, fontWeight: 500, margin: "0 0 6px", lineHeight: "28px", color: "#111" }}>
            {product.name}
          </h1>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <Stars count={stars} size={16} />
            <span style={{ fontSize: 13, color: "#007185" }}>{Math.floor(stars)} ratings</span>
            <span style={{ color: "#ddd" }}>|</span>
            <span style={{ fontSize: 13, color: "#007185" }}>{Math.floor(stars * 10 + 3)} answered questions</span>
          </div>

          <div style={{ borderTop: "1px solid #e7e7e7", borderBottom: "1px solid #e7e7e7", padding: "12px 0" }}>
            <div style={{ margin: "4px 0" }}>
              <span style={{ fontSize: 13, verticalAlign: "super", marginRight: 2 }}>$</span>
              <span style={{ fontSize: 28, fontWeight: 500 }}>{Math.floor(product.price)}</span>
              <span style={{ fontSize: 13, verticalAlign: "super" }}>
                .{(product.price % 1).toFixed(2).slice(2)}
              </span>
            </div>
            <p style={{ fontSize: 13, color: "#565959", margin: "4px 0 0" }}>
              No Import Fees & Free Shipping included
            </p>
          </div>

          <div style={{ marginTop: 12 }}>
            <p style={{ fontSize: 14, color: product.stock > 0 ? "#007600" : "#b12704", fontWeight: 500, margin: "0 0 6px" }}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : "Currently unavailable"}
            </p>
            {product.stock > 0 && (
              <p style={{ fontSize: 13, color: "#565959", margin: "0 0 8px" }}>
                Ships from and sold by <strong>Shop</strong>.
              </p>
            )}
          </div>

          <div style={{ borderTop: "1px solid #e7e7e7", paddingTop: 14, marginTop: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <label style={{ fontSize: 13, color: "#111" }}>Quantity:</label>
              <select value={qty} onChange={(e) => setQty(Number(e.target.value))} style={{
                padding: "6px 8px", border: "1px solid #ddd", borderRadius: 4,
                background: "#f0f2f2", fontSize: 13, cursor: "pointer",
              }}>
                {[...Array(Math.min(product.stock, 10)).keys()].map((n) => (
                  <option key={n + 1} value={n + 1}>{n + 1}</option>
                ))}
              </select>
            </div>

            <button onClick={handleAdd} style={{
              width: "100%", padding: "8px 0", fontSize: 13,
              background: "#ffd814", border: "1px solid #fcd200",
              borderRadius: 20, cursor: "pointer", fontWeight: 500,
              marginBottom: 8,
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#f7ca00"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#ffd814"}
              disabled={product.stock === 0}
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>

            <button style={{
              width: "100%", padding: "8px 0", fontSize: 13,
              background: "#ffa41c", border: "1px solid #ff8f00",
              borderRadius: 20, cursor: "pointer", fontWeight: 500,
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#fa8900"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#ffa41c"}
              disabled={product.stock === 0}
            >
              Buy Now
            </button>
          </div>

          <div style={{ borderTop: "1px solid #e7e7e7", marginTop: 16, paddingTop: 16 }}>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap", fontSize: 13, color: "#565959" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 18 }}>&#128666;</span>
                <span><strong>FREE delivery</strong> May 22–26.<br />Details</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 18 }}>&#128260;</span>
                <span><strong>30-day</strong> easy returns<br />Policy details</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ flex: "0 0 240px", minWidth: 220 }}>
          <div style={{
            border: "1px solid #e7e7e7", borderRadius: 8, padding: 16,
            background: "#fff",
          }}>
            <p style={{ fontSize: 13, color: "#007600", fontWeight: 500, margin: "0 0 4px" }}>
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </p>
            <div style={{ margin: "8px 0" }}>
              <span style={{ fontSize: 11, verticalAlign: "super", marginRight: 1 }}>$</span>
              <span style={{ fontSize: 20, fontWeight: 500 }}>{Math.floor(product.price)}</span>
              <span style={{ fontSize: 11, verticalAlign: "super" }}>
                .{(product.price % 1).toFixed(2).slice(2)}
              </span>
            </div>
            <p style={{ fontSize: 12, color: "#565959", margin: "0 0 10px" }}>
              No Import Fees & Free Shipping
            </p>
            <p style={{ fontSize: 12, color: "#565959", margin: "0 0 10px" }}>
              Ships from <strong>Shop</strong>
            </p>

            <button onClick={handleAdd} style={{
              width: "100%", padding: "7px 0", fontSize: 12,
              background: "#ffd814", border: "1px solid #fcd200",
              borderRadius: 20, cursor: "pointer", fontWeight: 500,
              marginBottom: 6,
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#f7ca00"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#ffd814"}
              disabled={product.stock === 0}
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>

            <button style={{
              width: "100%", padding: "7px 0", fontSize: 12,
              background: "#ffa41c", border: "1px solid #ff8f00",
              borderRadius: 20, cursor: "pointer", fontWeight: 500,
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#fa8900"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#ffa41c"}
              disabled={product.stock === 0}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 40, borderTop: "1px solid #e7e7e7", paddingTop: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, margin: "0 0 6px" }}>Product Description</h2>
        <p style={{ fontSize: 14, color: "#333", lineHeight: "22px", maxWidth: 700, margin: "0 0 24px" }}>
          {product.description}
        </p>

        <h2 style={{ fontSize: 20, fontWeight: 500, margin: "0 0 14px" }}>Product Information</h2>
        <table style={{ borderCollapse: "collapse", maxWidth: 600 }}>
          <tbody>
            {specs.map((s, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "#f7f7f7" : "#fff" }}>
                <td style={{ padding: "8px 14px", fontSize: 13, fontWeight: 600, color: "#111", border: "1px solid #e7e7e7", width: 160 }}>{s.label}</td>
                <td style={{ padding: "8px 14px", fontSize: 13, color: "#333", border: "1px solid #e7e7e7" }}>
                  {s.label === "SKU" ? s.value + skuSuffix : s.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: 24, display: "flex", gap: 32, flexWrap: "wrap", fontSize: 13, color: "#565959" }}>
          <div>
            <strong style={{ display: "block", marginBottom: 4 }}>Return Policy</strong>
            <p style={{ margin: 0, lineHeight: "20px" }}>
              This item can be returned within 30 days of delivery for a full refund. 
              Items must be returned in new and unused condition.
            </p>
          </div>
          <div>
            <strong style={{ display: "block", marginBottom: 4 }}>Customer Reviews</strong>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Stars count={stars} size={16} />
              <span style={{ color: "#007185" }}>{Math.floor(stars * 30 + 15)} ratings</span>
            </div>
            <p style={{ margin: "4px 0 0" }}>
              {Math.floor(stars * 10 + 5)} out of 5 stars
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
