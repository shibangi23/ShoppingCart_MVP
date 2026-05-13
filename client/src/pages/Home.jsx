import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const styles = {
  section: { padding: "60px 24px" },
  container: { maxWidth: 1100, margin: "0 auto" },
  hero: {
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    color: "#fff",
    textAlign: "center",
    padding: "100px 24px",
  },
  heroTitle: { fontSize: 48, fontWeight: 800, margin: "0 0 16px", letterSpacing: "-0.5px" },
  heroSub: { fontSize: 20, color: "#aab", margin: "0 0 36px", maxWidth: 560, marginInline: "auto" },
  cta: {
    display: "inline-block", padding: "14px 40px", fontSize: 16, fontWeight: 600,
    background: "#e94560", color: "#fff", borderRadius: 6, textDecoration: "none",
    transition: "background 0.2s",
  },
  sectionTitle: { fontSize: 28, fontWeight: 700, margin: "0 0 8px" },
  sectionSub: { color: "#888", margin: "0 0 36px", fontSize: 16 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: 24,
  },
  card: {
    background: "#fff", borderRadius: 10, overflow: "hidden",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)", textDecoration: "none", color: "inherit",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardImg: { width: "100%", height: 180, objectFit: "cover", display: "block" },
  cardBody: { padding: "14px 16px 18px" },
  cardName: { fontSize: 16, fontWeight: 600, margin: "0 0 4px" },
  cardPrice: { color: "#e94560", fontWeight: 700, fontSize: 18, margin: 0 },
  features: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32,
    textAlign: "center", marginTop: 16,
  },
  featureIcon: { fontSize: 36, marginBottom: 12 },
  featureTitle: { fontWeight: 600, margin: "0 0 6px", fontSize: 18 },
  featureDesc: { color: "#888", margin: 0, fontSize: 14, lineHeight: 1.5 },
};

export default function Home() {
  const { API } = useAuth();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${API}/products`).then((r) => r.json()).then(setProducts);
  }, [API]);

  const featured = products.slice(0, 4);

  return (
    <div>
      <section style={styles.hero}>
        <div style={styles.container}>
          <h1 style={styles.heroTitle}>Discover Your Style</h1>
          <p style={styles.heroSub}>
            Curated products for the modern lifestyle. Quality goods at prices you'll love.
          </p>
          <Link to="/products" style={styles.cta}
            onMouseEnter={(e) => e.target.style.background = "#d63851"}
            onMouseLeave={(e) => e.target.style.background = "#e94560"}
          >
            Shop Now
          </Link>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Featured Products</h2>
          <p style={styles.sectionSub}>Hand-picked just for you</p>
          <div style={styles.grid}>
            {featured.map((p) => (
              <Link key={p._id} to={`/products/${p._id}`} style={styles.card}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; }}
              >
                {p.image && <img src={p.image} alt={p.name} style={styles.cardImg} />}
                <div style={styles.cardBody}>
                  <p style={styles.cardName}>{p.name}</p>
                  <p style={styles.cardPrice}>${p.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ ...styles.section, background: "#fff" }}>
        <div style={styles.container}>
          <div style={styles.features}>
            <div>
              <div style={styles.featureIcon}>&#128666;</div>
              <h3 style={styles.featureTitle}>Free Shipping</h3>
              <p style={styles.featureDesc}>On orders over $50</p>
            </div>
            <div>
              <div style={styles.featureIcon}>&#128260;</div>
              <h3 style={styles.featureTitle}>Easy Returns</h3>
              <p style={styles.featureDesc}>30-day return policy</p>
            </div>
            <div>
              <div style={styles.featureIcon}>&#128179;</div>
              <h3 style={styles.featureTitle}>Secure Checkout</h3>
              <p style={styles.featureDesc}>Protected payments</p>
            </div>
            <div>
              <div style={styles.featureIcon}>&#129309;</div>
              <h3 style={styles.featureTitle}>24/7 Support</h3>
              <p style={styles.featureDesc}>Always here to help</p>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ textAlign: "center", padding: "32px 24px", color: "#aaa", fontSize: 14, borderTop: "1px solid #eee" }}>
        &copy; 2026 Shop. All rights reserved.
      </footer>
    </div>
  );
}
