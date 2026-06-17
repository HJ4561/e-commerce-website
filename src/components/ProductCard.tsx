// components/ProductCard.tsx – Warm Gold Theme
"use client";
import { useState } from "react";
import Link from "next/link";
import Stars from "./Stars";
import type { Product } from "@/lib/data";

export default function ProductCard({ product, delay = 0 }: { product: Product; delay?: number }) {
  const [hov, setHov] = useState(false);
  const [added, setAdded] = useState(false);

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cart = localStorage.getItem("verdana-cart");
    let items = cart ? JSON.parse(cart) : [];
    const existing = items.find((item: any) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("verdana-cart", JSON.stringify(items));
    window.dispatchEvent(new Event("cart-updated"));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Link href={`/product/${product.id}`} style={{ textDecoration: "none" }}>
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
        borderRadius: "16px", overflow: "hidden", background: "#fff", cursor: "pointer",
        boxShadow: hov ? "0 12px 24px rgba(0,0,0,0.08)" : "none",
        border: hov ? "1px solid #d9a91a" : "1px solid #e8e0d0",
        transition: "all 0.3s ease",
        animation: `fadeUp 0.5s ${delay}ms ease forwards`, opacity: 0,
      }}>
        <div style={{ height: "240px", overflow: "hidden", position: "relative", background: "#fefaf0" }}>
          <img src={product.img} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease", transform: hov ? "scale(1.05)" : "scale(1)" }} />
          {product.badge && (
            <div style={{ position: "absolute", top: "12px", left: "12px", background: product.badge === "Sale" ? "#d9a91a" : "#2c2c2c", color: product.badge === "Sale" ? "#1a1a1a" : "#fff", fontSize: "0.65rem", fontWeight: 600, textTransform: "uppercase", padding: "4px 12px", borderRadius: "20px" }}>
              {product.badge}
            </div>
          )}
          <button style={{ position: "absolute", top: "12px", right: "12px", width: "32px", height: "32px", borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.9)", fontSize: "1rem", cursor: "pointer", opacity: hov ? 1 : 0, transform: hov ? "scale(1)" : "scale(0.7)", transition: "all 0.3s ease", color: "#d9a91a" }}>♡</button>
        </div>
        <div style={{ padding: "16px" }}>
          <div style={{ fontSize: "0.7rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>{product.cat}</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.95rem", fontWeight: 600, color: "#2c2c2c", marginBottom: "6px" }}>{product.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}><Stars n={product.r} /><span style={{ fontSize: "0.7rem", color: "#9ca3af" }}>({product.rv})</span></div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "baseline" }}>
              <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "#d9a91a" }}>${product.price}</span>
              {product.orig && <span style={{ fontSize: "0.75rem", color: "#9ca3af", textDecoration: "line-through" }}>${product.orig}</span>}
            </div>
            <button onClick={addToCart} style={{ background: added ? "#d9a91a" : "transparent", color: added ? "#1a1a1a" : "#d9a91a", border: "1px solid #d9a91a", borderRadius: "8px", padding: "6px 14px", fontSize: "0.7rem", fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "all 0.2s" }}
              onMouseEnter={e => { if (!added) { e.currentTarget.style.background = "#d9a91a"; e.currentTarget.style.color = "#1a1a1a"; } }}
              onMouseLeave={e => { if (!added) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#d9a91a"; } }}>
              {added ? "✓ Added" : "+ Add"}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}