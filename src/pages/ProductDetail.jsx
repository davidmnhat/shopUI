import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products, formatVND } from "../data/products";
import { useCart } from "../cart/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const cart = useCart();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === id);

  const handleAdd = () => {
    cart.add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (!product) {
    return (
      <div style={{ borderRadius: 20, border: "1px solid #e2e8f0", background: "#fff", padding: 40 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: "#0f172a" }}>Không tìm thấy sản phẩm</div>
        <p style={{ marginTop: 8, fontSize: 13, color: "#64748b" }}>Sản phẩm không tồn tại hoặc đã bị xoá.</p>
        <Link
          to="/"
          style={{
            display: "inline-block", marginTop: 20,
            padding: "10px 20px", borderRadius: 12,
            background: "#0f172a", color: "#fff",
            fontSize: 13, fontWeight: 600, textDecoration: "none",
          }}
        >
          ← Quay về danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "#0f172a", margin: 0, letterSpacing: "-0.03em" }}>
            Chi tiết sản phẩm
          </h1>
          <p style={{ marginTop: 5, fontSize: 13, color: "#64748b" }}>Xem thông tin đầy đủ và thêm vào giỏ hàng.</p>
        </div>
        <Link
          to="/"
          style={{
            padding: "8px 16px", borderRadius: 12,
            border: "1.5px solid #e2e8f0",
            fontSize: 12.5, fontWeight: 600, color: "#475569",
            textDecoration: "none", background: "#fff",
            transition: "all 0.15s",
          }}
        >
          ← Về danh sách
        </Link>
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
        {/* Image */}
        <div style={{
          borderRadius: 20, overflow: "hidden",
          border: "1px solid #e2e8f0",
          background: "#f8fafc",
          boxShadow: "0 4px 24px rgba(15,23,42,0.08)",
        }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }}
            loading="lazy"
          />
        </div>

        {/* Info column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Main info card */}
          <div style={{
            borderRadius: 20, border: "1px solid #e2e8f0",
            background: "#fff", padding: 24,
            boxShadow: "0 2px 12px rgba(15,23,42,0.05)",
          }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#0f172a", lineHeight: 1.2 }}>
              {product.name}
            </div>
            <div style={{
              display: "inline-block", marginTop: 12,
              padding: "6px 16px", borderRadius: 10,
              background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
              border: "1px solid #bbf7d0",
            }}>
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#16a34a" }}>
                {formatVND(product.price)}
              </span>
            </div>
            <p style={{ marginTop: 14, fontSize: 13.5, color: "#475569", lineHeight: 1.7 }}>
              {product.description}
            </p>

            <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
              <button
                onClick={handleAdd}
                style={{
                  flex: 1, padding: "11px 16px",
                  borderRadius: 12, border: "none",
                  fontSize: 13, fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  background: added
                    ? "linear-gradient(135deg, #16a34a, #22c55e)"
                    : "linear-gradient(135deg, #0f172a, #1e3a5f)",
                  color: "#fff",
                  boxShadow: added
                    ? "0 4px 16px rgba(22,163,74,0.35)"
                    : "0 4px 16px rgba(15,23,42,0.2)",
                }}
              >
                {added ? "✓ Đã thêm vào giỏ" : "Thêm vào giỏ"}
              </button>
              <Link
                to="/cart"
                style={{
                  flex: 1, padding: "11px 16px", textAlign: "center",
                  borderRadius: 12, border: "1.5px solid #e2e8f0",
                  fontSize: 13, fontWeight: 600, color: "#374151",
                  textDecoration: "none", background: "#fff",
                }}
              >
                Xem giỏ hàng
              </Link>
            </div>
          </div>

          {/* Specs */}
          <div style={{
            borderRadius: 20, border: "1px solid #e2e8f0",
            background: "#fff", padding: 20,
            boxShadow: "0 2px 12px rgba(15,23,42,0.05)",
          }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: "#0f172a", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Thông số nổi bật
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {product.specs.map((s) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: 6,
                    background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
                    display: "grid", placeItems: "center",
                    fontSize: 11, color: "#16a34a", flexShrink: 0,
                  }}>✓</span>
                  <span style={{ fontSize: 13, color: "#374151" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA suggestion */}
          <div style={{
            borderRadius: 20, border: "1px solid #e2e8f0",
            background: "linear-gradient(135deg, #f8fafc, #f1f5f9)",
            padding: 20,
          }}>
            <div style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.7 }}>
              💡 Quay về danh sách để chọn thêm sản phẩm khác, hoặc tiến hành thanh toán ngay.
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <Link
                to="/"
                style={{
                  padding: "8px 16px", borderRadius: 10,
                  border: "1.5px solid #e2e8f0",
                  fontSize: 12, fontWeight: 600, color: "#374151",
                  textDecoration: "none", background: "#fff",
                }}
              >
                Mua thêm
              </Link>
              <Link
                to="/cart"
                style={{
                  padding: "8px 16px", borderRadius: 10,
                  background: "linear-gradient(135deg, #16a34a, #22c55e)",
                  fontSize: 12, fontWeight: 700, color: "#fff",
                  textDecoration: "none",
                  boxShadow: "0 4px 12px rgba(22,163,74,0.3)",
                }}
              >
                Thanh toán →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
