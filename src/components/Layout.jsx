import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../cart/CartContext";

export default function Layout({ children }) {
  const cart = useCart();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'DM Sans', sans-serif", backgroundColor: "#f8fafc" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40"
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid #e2e8f0",
          boxShadow: "0 1px 12px rgba(15,23,42,0.06)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className="grid place-items-center rounded-2xl text-white"
              style={{
                width: 40, height: 40,
                background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)",
                boxShadow: "0 4px 14px rgba(15,23,42,0.25)",
              }}
            >
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16 }}>S</span>
            </div>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#0f172a" }}>
                Shop UI
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 400 }}>React + Tailwind</div>
            </div>
          </Link>

          <nav className="flex items-center gap-1.5">
            <NavLink
              to="/"
              end
              className={({ isActive }) => isActive ? "nav-active" : "nav-idle"}
              style={({ isActive }) => ({
                padding: "7px 14px",
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 500,
                transition: "all 0.18s ease",
                textDecoration: "none",
                background: isActive ? "#0f172a" : "transparent",
                color: isActive ? "#fff" : "#475569",
              })}
            >
              Sản phẩm
            </NavLink>

            <Link
              to="/cart"
              className="relative"
              style={{
                padding: "7px 14px",
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 500,
                transition: "all 0.18s ease",
                textDecoration: "none",
                background: location.pathname.startsWith("/cart") ? "#0f172a" : "transparent",
                color: location.pathname.startsWith("/cart") ? "#fff" : "#475569",
              }}
            >
              Giỏ hàng
              {cart.count > 0 && (
                <span
                  className="badge-pop absolute"
                  style={{
                    top: -6, right: -6,
                    minWidth: 20, height: 20,
                    borderRadius: 99,
                    background: "linear-gradient(135deg, #16a34a, #22c55e)",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                    display: "grid",
                    placeItems: "center",
                    padding: "0 4px",
                    boxShadow: "0 2px 8px rgba(22,163,74,0.4)",
                  }}
                >
                  {cart.count}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
        {children}
      </main>

      <footer style={{ borderTop: "1px solid #e2e8f0", background: "#fff", padding: "24px 0" }}>
        <div className="mx-auto max-w-6xl px-5 flex items-center justify-between">
          <span style={{ fontSize: 12, color: "#94a3b8" }}>
            © {new Date().getFullYear()} Shop UI — demo 3 trang
          </span>
          <span style={{ fontSize: 12, color: "#cbd5e1" }}>React · React Router · Tailwind v4</span>
        </div>
      </footer>
    </div>
  );
}
