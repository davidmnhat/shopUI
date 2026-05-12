import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { products, formatVND } from "../data/products";
import { useCart } from "../cart/CartContext";

export default function ProductList() {
  const cart = useCart();
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  const handleAdd = (p) => {
    cart.add(p);
    setAdded((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [p.id]: false })), 1200);
  };

  return (
    <div className="page-enter space-y-8">
      {/* Header row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: "#0f172a", letterSpacing: "-0.03em", margin: 0 }}>
            Danh sách sản phẩm
          </h1>
          <p style={{ marginTop: 6, fontSize: 13, color: "#64748b" }}>
            Bấm <strong style={{ color: "#0f172a" }}>Xem chi tiết</strong> hoặc{" "}
            <strong style={{ color: "#0f172a" }}>Thêm vào giỏ</strong> để bắt đầu.
          </p>
        </div>

        <div style={{ minWidth: 260 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: 6 }}>
            Tìm kiếm
          </label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 14 }}>🔍</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ví dụ: bàn phím, tai nghe..."
              style={{
                width: "100%",
                paddingLeft: 36,
                paddingRight: 12,
                paddingTop: 10,
                paddingBottom: 10,
                borderRadius: 12,
                border: "1.5px solid #e2e8f0",
                background: "#fff",
                fontSize: 13,
                outline: "none",
                fontFamily: "'DM Sans', sans-serif",
                transition: "border-color 0.15s, box-shadow 0.15s",
                boxShadow: "0 1px 3px rgba(15,23,42,0.04)",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#0f172a";
                e.target.style.boxShadow = "0 0 0 3px rgba(15,23,42,0.08)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#e2e8f0";
                e.target.style.boxShadow = "0 1px 3px rgba(15,23,42,0.04)";
              }}
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-5 stagger" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
        {filtered.map((p) => (
          <div
            key={p.id}
            className="card-hover"
            style={{
              borderRadius: 20,
              border: "1px solid #e2e8f0",
              background: "#fff",
              overflow: "hidden",
              boxShadow: "0 2px 12px rgba(15,23,42,0.06)",
            }}
          >
            {/* Image */}
            <div style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden", background: "#f1f5f9" }}>
              <img
                src={p.image}
                alt={p.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                loading="lazy"
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
              />
              <div style={{
                position: "absolute", top: 12, left: 12,
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(8px)",
                padding: "3px 10px",
                borderRadius: 99,
                fontSize: 11,
                fontWeight: 600,
                color: "#0f172a",
                letterSpacing: "0.04em",
              }}>
                NEW
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: "16px 16px 18px" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#0f172a", lineHeight: 1.3, marginBottom: 4 }}>
                {p.name}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#16a34a", marginBottom: 8 }}>
                {formatVND(p.price)}
              </div>
              <p style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.6, marginBottom: 14, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {p.description}
              </p>

              <div style={{ display: "flex", gap: 8 }}>
                <Link
                  to={`/product/${p.id}`}
                  style={{
                    flex: 1, textAlign: "center", textDecoration: "none",
                    padding: "9px 12px",
                    borderRadius: 11,
                    border: "1.5px solid #e2e8f0",
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: "#374151",
                    transition: "all 0.15s",
                    background: "#fff",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#94a3b8"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#e2e8f0"; }}
                >
                  Xem chi tiết
                </Link>

                <button
                  onClick={() => handleAdd(p)}
                  style={{
                    flex: 1,
                    padding: "9px 12px",
                    borderRadius: 11,
                    border: "none",
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    background: added[p.id]
                      ? "linear-gradient(135deg, #16a34a, #22c55e)"
                      : "linear-gradient(135deg, #0f172a, #1e3a5f)",
                    color: "#fff",
                    boxShadow: added[p.id]
                      ? "0 4px 14px rgba(22,163,74,0.35)"
                      : "0 4px 14px rgba(15,23,42,0.2)",
                    transform: added[p.id] ? "scale(0.97)" : "scale(1)",
                  }}
                >
                  {added[p.id] ? "✓ Đã thêm" : "Thêm vào giỏ"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{
          borderRadius: 20,
          border: "2px dashed #e2e8f0",
          background: "#fff",
          padding: "60px 20px",
          textAlign: "center",
        }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#0f172a" }}>Không tìm thấy sản phẩm</div>
          <div style={{ marginTop: 6, fontSize: 13, color: "#94a3b8" }}>Thử từ khóa khác nhé.</div>
        </div>
      )}
    </div>
  );
}
