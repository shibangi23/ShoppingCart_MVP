import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const linkStyle = (active) => ({
  textDecoration: "none",
  color: active ? "#e94560" : "#555",
  fontWeight: active ? 600 : 400,
  fontSize: 14,
  padding: "4px 0",
  borderBottom: active ? "2px solid #e94560" : "2px solid transparent",
  transition: "color 0.2s, border-color 0.2s",
});

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const location = useLocation();

  return (
    <nav style={{
      display: "flex", gap: 24, padding: "14px 32px",
      borderBottom: "1px solid #eee", alignItems: "center",
      background: "#fff", position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
    }}>
      <Link to="/" style={{
        fontWeight: 800, textDecoration: "none", color: "#1a1a2e",
        fontSize: 20, letterSpacing: "-0.5px", marginRight: 8,
      }}>
        Shop
      </Link>
      <Link to="/products" style={linkStyle(location.pathname === "/products")}
        onMouseEnter={(e) => { if (location.pathname !== "/products") e.target.style.color = "#e94560"; }}
        onMouseLeave={(e) => { if (location.pathname !== "/products") e.target.style.color = "#555"; }}
      >
        Products
      </Link>
      <Link to="/cart" style={linkStyle(location.pathname === "/cart")}
        onMouseEnter={(e) => { if (location.pathname !== "/cart") e.target.style.color = "#e94560"; }}
        onMouseLeave={(e) => { if (location.pathname !== "/cart") e.target.style.color = "#555"; }}
      >
        Cart ({items.length})
      </Link>
      <div style={{ marginLeft: "auto", display: "flex", gap: 16, alignItems: "center" }}>
        {user ? (
          <>
            <span style={{ fontSize: 14, color: "#888" }}>Hi, {user.name}</span>
            {user.isAdmin && (
              <Link to="/admin" style={linkStyle(location.pathname.startsWith("/admin"))}
                onMouseEnter={(e) => { if (!location.pathname.startsWith("/admin")) e.target.style.color = "#e94560"; }}
                onMouseLeave={(e) => { if (!location.pathname.startsWith("/admin")) e.target.style.color = "#555"; }}
              >
                Admin
              </Link>
            )}
            <Link to="/myorders" style={{ ...linkStyle(false), fontSize: 13 }}
              onMouseEnter={(e) => e.target.style.color = "#e94560"}
              onMouseLeave={(e) => e.target.style.color = "#555"}
            >
              My Orders
            </Link>
            <button onClick={logout} style={{
              cursor: "pointer", border: "1px solid #ddd", borderRadius: 6,
              padding: "6px 14px", fontSize: 13, background: "#fff",
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle(location.pathname === "/login")}
              onMouseEnter={(e) => { if (location.pathname !== "/login") e.target.style.color = "#e94560"; }}
              onMouseLeave={(e) => { if (location.pathname !== "/login") e.target.style.color = "#555"; }}
            >
              Login
            </Link>
            <Link to="/register" style={{
              textDecoration: "none", background: "#e94560", color: "#fff",
              padding: "8px 18px", borderRadius: 6, fontSize: 14, fontWeight: 600,
            }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
