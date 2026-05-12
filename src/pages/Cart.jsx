import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../cart/CartContext";
import { formatVND } from "../data/products";

export default function Cart() {
  const cart = useCart();
  const [showNotify, setShowNotify] = useState(false);

  const handleCheckout = () => {
    cart.clear();
    setShowNotify(true);
  };

  useEffect(() => {
    if (showNotify) {
      const t = setTimeout(() => setShowNotify(false), 2500);
      return () => clearTimeout(t);
    }
  }, [showNotify]);

  if (cart.itemsList.length === 0) {
    return (
      <div className="page-enter" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: "#0f172a", margin: 0, letterSpacing: "-0.03em" }}>
          Giỏ hàng
        </h1>
        <div style={{
          borderRadius: 20, border: "2px dashed #e2e8f0",
          background: "#fff", padding: "64px 20px", textAlign: "center",
        }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>🛒</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#0f172a" }}>
            Giỏ hàng đang trống
          </div>
          <p style={{ marginTop: 8, fontSize: 13, color: "#94a3b8" }}>
            Hãy quay lại danh sách sản phẩm để thêm món bạn thích.
          </p>
          <Link
            to="/"
            style={{
              display: "inline-block", marginTop: 24,
              padding: "11px 24px", borderRadius: 12,
              background: "linear-gradient(135deg, #0f172a, #1e3a5f)",
              color: "#fff", fontSize: 13, fontWeight: 700,
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(15,23,42,0.2)",
            }}
          >
            ← Về danh sách sản phẩm
          </Link>
        </div>
        {showNotify && (
          <div className="notify-enter" style={{
            position: "fixed", top: 24, right: 24, zIndex: 50,
            background: "linear-gradient(135deg, #16a34a, #22c55e)",
            color: "#fff", padding: "14px 22px", borderRadius: 14,
            fontWeight: 700, fontSize: 14,
            boxShadow: "0 8px 30px rgba(22,163,74,0.4)",
          }}>
            ✓ Thanh toán thành công!
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: "#0f172a", margin: 0, letterSpacing: "-0.03em" }}>
              Giỏ hàng
            </h1>
            <p style={{ marginTop: 5, fontSize: 13, color: "#64748b" }}>
              Điều chỉnh số lượng hoặc xoá sản phẩm bất kỳ lúc nào.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Link
              to="/"
              style={{
                padding: "8px 16px", borderRadius: 12,
                border: "1.5px solid #e2e8f0",
                fontSize: 12.5, fontWeight: 600, color: "#374151",
                textDecoration: "none", background: "#fff",
              }}
            >
              ← Mua thêm
            </Link>
            <button
              onClick={cart.clear}
              style={{
                padding: "8px 16px", borderRadius: 12,
                border: "1.5px solid #fecaca",
                fontSize: 12.5, fontWeight: 600, color: "#ef4444",
                cursor: "pointer", background: "#fff",
              }}
            >
              Xoá tất cả
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", alignItems: "start" }}>
        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, gridColumn: "span 2" }}>
          {cart.itemsList.map(({ product, qty }) => (
            <div
              key={product.id}
              style={{
                display: "flex", gap: 16,
                borderRadius: 18, border: "1px solid #e2e8f0",
                background: "#fff", padding: 16,
                boxShadow: "0 2px 8px rgba(15,23,42,0.05)",
                transition: "box-shadow 0.15s",
              }}
            >
              <div style={{
                width: 96, height: 72, borderRadius: 12,
                overflow: "hidden", background: "#f1f5f9",
                flexShrink: 0,
              }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>

              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                  <div>
                    <Link
                      to={`/product/${product.id}`}
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 700, fontSize: 14.5,
                        color: "#0f172a", textDecoration: "none",
                        display: "-webkit-box", WebkitLineClamp: 1,
                        WebkitBoxOrient: "vertical", overflow: "hidden",
                      }}
                    >
                      {product.name}
                    </Link>
                    <div style={{ marginTop: 3, fontSize: 12.5, color: "#64748b" }}>
                      Đơn giá: <span style={{ fontWeight: 700, color: "#16a34a" }}>{formatVND(product.price)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => cart.remove(product.id)}
                    style={{
                      padding: "5px 12px", borderRadius: 9,
                      border: "1.5px solid #fecaca",
                      fontSize: 12, fontWeight: 600, color: "#ef4444",
                      cursor: "pointer", background: "#fff", flexShrink: 0,
                    }}
                  >
                    Xoá
                  </button>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  {/* Qty control */}
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 2,
                    borderRadius: 10, border: "1.5px solid #e2e8f0",
                    background: "#f8fafc", padding: 3,
                  }}>
                    <button
                      onClick={() => cart.dec(product.id)}
                      style={{
                        width: 30, height: 30, borderRadius: 8,
                        border: "none", background: "#fff",
                        fontSize: 16, fontWeight: 700, color: "#374151",
                        cursor: "pointer",
                        boxShadow: "0 1px 3px rgba(15,23,42,0.08)",
                      }}
                    >
                      −
                    </button>
                    <div style={{ minWidth: 32, textAlign: "center", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
                      {qty}
                    </div>
                    <button
                      onClick={() => cart.inc(product.id)}
                      style={{
                        width: 30, height: 30, borderRadius: 8,
                        border: "none", background: "#fff",
                        fontSize: 16, fontWeight: 700, color: "#374151",
                        cursor: "pointer",
                        boxShadow: "0 1px 3px rgba(15,23,42,0.08)",
                      }}
                    >
                      +
                    </button>
                  </div>

                  <div style={{ fontSize: 13, color: "#64748b" }}>
                    Thành tiền:{" "}
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#0f172a" }}>
                      {formatVND(qty * product.price)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <div style={{
            position: "sticky", top: 88,
            borderRadius: 20, border: "1px solid #e2e8f0",
            background: "#fff", padding: 24,
            boxShadow: "0 4px 24px rgba(15,23,42,0.08)",
          }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16, color: "#0f172a", marginBottom: 18 }}>
              Tóm tắt đơn hàng
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#64748b" }}>
                <span>Số lượng sản phẩm</span>
                <span style={{ fontWeight: 700, color: "#0f172a" }}>{cart.count}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#64748b" }}>
                <span>Tạm tính</span>
                <span style={{ fontWeight: 700, color: "#0f172a" }}>{formatVND(cart.subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#64748b" }}>
                <span>Phí vận chuyển</span>
                <span style={{ fontWeight: 700, color: "#16a34a" }}>Miễn phí</span>
              </div>

              <div style={{ height: 1, background: "#f1f5f9", margin: "4px 0" }} />

              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#0f172a" }}>Tổng cộng</span>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: "#16a34a" }}>
                  {formatVND(cart.subtotal)}
                </span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              style={{
                marginTop: 20,
                width: "100%", padding: "13px 0",
                borderRadius: 12, border: "none",
                background: "linear-gradient(135deg, #16a34a, #22c55e)",
                color: "#fff", fontSize: 14, fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 6px 20px rgba(22,163,74,0.35)",
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(22,163,74,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(22,163,74,0.35)";
              }}
            >
              Thanh toán (demo)
            </button>

            <p style={{ marginTop: 10, textAlign: "center", fontSize: 11.5, color: "#cbd5e1" }}>
              🔒 Demo — không tích hợp cổng thanh toán
            </p>
          </div>
        </div>
      </div>

      {/* Notification */}
      {showNotify && (
        <div
          className="notify-enter"
          style={{
            position: "fixed", top: 24, right: 24, zIndex: 50,
            background: "linear-gradient(135deg, #16a34a, #22c55e)",
            color: "#fff", padding: "14px 22px", borderRadius: 14,
            fontWeight: 700, fontSize: 14,
            boxShadow: "0 8px 30px rgba(22,163,74,0.4)",
            display: "flex", alignItems: "center", gap: 8,
          }}
        >
          <span style={{ fontSize: 18 }}>✓</span> Thanh toán thành công!
        </div>
      )}
    </div>
  );
}
