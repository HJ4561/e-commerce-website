"use client";
import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categoryAPI, productAPI, cartAPI, wishlistAPI } from "@/lib/api";
import { ShoppingBag, Heart, Eye, GitCompare, Minus, Plus, X } from "lucide-react";
import toast from "react-hot-toast";

// ─── TYPES ────────────────────────────────────────────────────────────────────
type Product = {
  id: number;
  name: string;
  price: number;
  prist_price: number | null;
  category_name: string;
  primary_image: string;
  in_stock: boolean;
  stock: number;
  description?: string;
  rating?: number;
  review_count?: number;
};

type Category = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
};

// ─── SORT OPTIONS ─────────────────────────────────────────────────────────────
const SORT_OPS = [
  { key: "featured",   label: "Featured" },
  { key: "newest",     label: "Newest First" },
  { key: "price-asc",  label: "Price: Low → High" },
  { key: "price-desc", label: "Price: High → Low" },
  { key: "rating",     label: "Top Rated" },
];

const MAX_COMPARE = 4;

// Color constants
const colors = {
  olive: '#758545',
  charcoal: '#384347',
  cream: '#f8ecde',
  ivory: '#f7f5e8',
  muted: '#8a9094',
  terra: '#e84c1e',
  white: '#ffffff',
  gold: '#c4a45a',
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function Stars({ n, sz = ".72rem" }: { n: number; sz?: string }) {
  const rating = n || 0;
  return (
    <span style={{ color: colors.gold, fontSize: sz }}>
      {"★".repeat(Math.floor(rating))}
      {"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function BadgePill({ label }: { label: string }) {
  const bg = label === "Sale" ? colors.terra : label === "New" ? colors.olive : colors.charcoal;
  return (
    <span style={{ background: bg, color: "#fff", fontSize: ".57rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" as const, padding: "3px 10px", borderRadius: "20px", whiteSpace: "nowrap" as const }}>
      {label}
    </span>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: colors.charcoal, color: "#fff", borderRadius: "50px", padding: "5px 12px 5px 14px", fontSize: ".74rem", fontWeight: 600 }}>
      {label}
      <button onClick={onRemove} style={{ width: "16px", height: "16px", borderRadius: "50%", border: "none", background: "rgba(255,255,255,.25)", color: "#fff", fontSize: ".62rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
    </span>
  );
}

// ─── RANGE SLIDER ─────────────────────────────────────────────────────────────
function RangeSlider({ min, max, value, onChange }: { min: number; max: number; value: [number, number]; onChange: (v: [number, number]) => void }) {
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        {[0, 1].map(i => <span key={i} style={{ fontSize: ".76rem", fontWeight: 700, color: colors.charcoal, background: colors.cream, padding: "3px 10px", borderRadius: "50px" }}>PKR {value[i].toLocaleString()}</span>)}
      </div>
      <div style={{ position: "relative", height: "6px", background: colors.cream, borderRadius: "3px", margin: "8px 0 4px" }}>
        <div style={{ position: "absolute", left: `${pct(value[0])}%`, right: `${100 - pct(value[1])}%`, top: 0, bottom: 0, background: colors.olive, borderRadius: "3px" }} />
        {[0, 1].map(i => (
          <input key={i} type="range" min={min} max={max} value={value[i]}
            onChange={e => { const v = +e.target.value; const nv: [number, number] = [...value] as [number, number]; nv[i] = i === 0 ? Math.min(v, value[1] - 500) : Math.max(v, value[0] + 500); onChange(nv); }}
            style={{ position: "absolute", inset: 0, width: "100%", opacity: 0, cursor: "pointer", zIndex: i + 1, height: "100%" }}
          />
        ))}
        {[0, 1].map(i => (
          <div key={i} style={{ position: "absolute", top: "50%", left: `${pct(value[i])}%`, transform: "translate(-50%,-50%)", width: "18px", height: "18px", borderRadius: "50%", background: colors.charcoal, border: "2px solid #fff", boxShadow: "0 2px 8px rgba(56,67,71,.25)", pointerEvents: "none" }} />
        ))}
      </div>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ badgeFilter, setBadgeFilter, priceRange, setPriceRange, onlyStock, setOnlyStock, onClear, activeCount, minRating, setMinRating }: any) {
  const BADGES = ["All", "New", "Sale"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
      {activeCount > 0 && (
        <button onClick={onClear} style={{ display: "flex", alignItems: "center", gap: "8px", background: "#fff5f5", border: "1px solid #ffcdd2", borderRadius: "10px", padding: "9px 14px", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".8rem", fontWeight: 700, color: colors.terra }}>
          ✕ Clear {activeCount} filter{activeCount > 1 ? "s" : ""}
        </button>
      )}
      {/* Status */}
      <div>
        <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase" as const, color: colors.muted, marginBottom: "10px" }}>Status</div>
        {BADGES.map(b => (
          <button key={b} onClick={() => setBadgeFilter(b === "All" ? b : badgeFilter === b ? "All" : b)}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", padding: "9px 12px", borderRadius: "10px", border: "none", background: badgeFilter === b ? colors.ivory : "transparent", color: badgeFilter === b ? colors.charcoal : colors.muted, fontFamily: "'DM Sans',sans-serif", fontSize: ".86rem", fontWeight: badgeFilter === b ? 700 : 500, cursor: "pointer", textAlign: "left" as const, transition: "all .18s ease", marginBottom: "1px" }}>
            {b}
            {badgeFilter === b && <span style={{ color: colors.olive, fontSize: ".78rem" }}>✓</span>}
          </button>
        ))}
      </div>
      {/* Price */}
      <div>
        <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase" as const, color: colors.muted, marginBottom: "10px" }}>Price Range (PKR)</div>
        <RangeSlider min={0} max={200000} value={priceRange} onChange={setPriceRange} />
        <div style={{ display: "flex", gap: "6px", marginTop: "8px" }}>
          {[
            [0, 10000, "Under PKR 10k"],
            [10000, 50000, "PKR 10k–50k"],
            [50000, 200000, "PKR 50k+"],
          ].map(([lo, hi, lbl]) => (
            <button key={lbl} onClick={() => setPriceRange([lo as number, hi as number])} style={{ flex: 1, padding: "6px 4px", borderRadius: "8px", border: "1.5px solid", borderColor: priceRange[0] === lo && priceRange[1] === hi ? colors.charcoal : colors.cream, background: priceRange[0] === lo && priceRange[1] === hi ? colors.charcoal : "transparent", color: priceRange[0] === lo && priceRange[1] === hi ? "#fff" : colors.charcoal, fontSize: ".65rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all .2s ease" }}>{lbl}</button>
          ))}
        </div>
      </div>
      {/* Availability */}
      <div>
        <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase" as const, color: colors.muted, marginBottom: "10px" }}>Availability</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: colors.ivory, borderRadius: "12px" }}>
          <span style={{ fontSize: ".86rem", fontWeight: 500, color: colors.charcoal }}>In stock only</span>
          <div onClick={() => setOnlyStock((s: boolean) => !s)} style={{ width: "44px", height: "24px", borderRadius: "12px", background: onlyStock ? colors.olive : "#ddd", cursor: "pointer", position: "relative", transition: "background .3s", flexShrink: 0 }}>
            <div style={{ position: "absolute", top: "3px", left: onlyStock ? "23px" : "3px", width: "18px", height: "18px", borderRadius: "50%", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,.18)", transition: "left .3s" }} />
          </div>
        </div>
      </div>
      {/* Min rating */}
      <div>
        <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase" as const, color: colors.muted, marginBottom: "10px" }}>Min Rating</div>
        {[4.5, 4, 3.5, 3].map(r => (
          <button key={r} onClick={() => setMinRating(minRating === r ? 0 : r)}
            style={{ display: "flex", alignItems: "center", gap: "8px", width: "100%", padding: "8px 12px", borderRadius: "10px", border: "none", background: minRating === r ? colors.ivory : "transparent", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".84rem", color: colors.charcoal, transition: "background .15s", textAlign: "left" as const }}
            onMouseEnter={e => e.currentTarget.style.background = colors.ivory}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <Stars n={r} /><span style={{ fontSize: ".76rem", color: colors.muted }}>& up</span>
            {minRating === r && <span style={{ marginLeft: "auto", color: colors.olive }}>✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── QUICK VIEW MODAL ─────────────────────────────────────────────────────────
function QuickViewModal({ p, onClose, onAddToCart, onWishlist, inWishlist }: any) {
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleAddToCart = async () => {
    setAdding(true);
    await onAddToCart(p.id, qty);
    setAdding(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }} onClick={onClose}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(56,67,71,.55)", backdropFilter: "blur(6px)" }} />
      <div onClick={e => e.stopPropagation()} style={{ position: "relative", background: "#fff", borderRadius: "32px", overflow: "hidden", maxWidth: "900px", width: "100%", maxHeight: "85vh", display: "flex", flexWrap: "wrap", boxShadow: "0 40px 100px rgba(56,67,71,.25)" }}>
        <button onClick={onClose} style={{ position: "absolute", top: "18px", right: "18px", width: "36px", height: "36px", borderRadius: "50%", border: "none", background: colors.cream, fontSize: "1.1rem", cursor: "pointer", color: colors.charcoal, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}>×</button>
        <div style={{ flex: 1, minWidth: "280px" }}>
          <img src={p.primary_image || `https://placehold.co/600x600?text=${p.name}`} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ flex: 1, padding: "32px", overflowY: "auto" }}>
          {p.category_name && <div style={{ fontSize: ".63rem", color: colors.olive, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", marginBottom: "8px" }}>{p.category_name}</div>}
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.55rem", fontWeight: 700, color: colors.charcoal, lineHeight: 1.2, marginBottom: "12px" }}>{p.name}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
            <Stars n={p.rating || 4} sz=".85rem" />
            <span style={{ fontSize: ".76rem", color: colors.muted }}>({p.review_count || 0} reviews)</span>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "baseline", marginBottom: "20px" }}>
            <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.8rem", fontWeight: 700, color: colors.olive }}>PKR {p.price?.toLocaleString()}</span>
            {p.prist_price && <span style={{ fontSize: ".88rem", color: "#bbb", textDecoration: "line-through" }}>PKR {p.prist_price?.toLocaleString()}</span>}
          </div>
          <p style={{ fontSize: ".88rem", color: colors.muted, lineHeight: 1.7, marginBottom: "20px" }}>{p.description || "No description available."}</p>
          
          {/* Stock Status */}
          <div style={{ marginBottom: "20px" }}>
            {p.in_stock && p.stock > 0 ? (
              <span style={{ color: "#22c55e", fontSize: ".8rem", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", height: "8px", background: "#22c55e", borderRadius: "50%" }}></span>
                In Stock ({p.stock} available)
              </span>
            ) : (
              <span style={{ color: colors.terra, fontSize: ".8rem", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", height: "8px", background: colors.terra, borderRadius: "50%" }}></span>
                Out of Stock
              </span>
            )}
          </div>
          
          <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", border: `2px solid ${colors.cream}`, borderRadius: "30px", overflow: "hidden" }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: "40px", height: "44px", border: "none", background: "transparent", fontSize: "1.1rem", cursor: "pointer", color: colors.charcoal }}>−</button>
              <span style={{ width: "40px", textAlign: "center", fontWeight: 700 }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ width: "40px", height: "44px", border: "none", background: "transparent", fontSize: "1.1rem", cursor: "pointer", color: colors.charcoal }}>+</button>
            </div>
            <button onClick={handleAddToCart} disabled={!p.in_stock || adding} style={{ flex: 1, background: adding ? colors.olive : colors.charcoal, color: "#fff", border: "none", borderRadius: "30px", padding: "12px", fontSize: ".9rem", fontWeight: 700, cursor: p.in_stock ? "pointer" : "not-allowed", transition: "background .25s", opacity: p.in_stock ? 1 : 0.5 }}>
              {adding ? "Adding..." : "Add to Cart"}
            </button>
            <button onClick={() => onWishlist(p.id)} style={{ width: "48px", height: "44px", borderRadius: "30px", border: `2px solid ${colors.cream}`, background: inWishlist ? colors.terra : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: inWishlist ? "#fff" : colors.charcoal }}>
              <Heart size={18} fill={inWishlist ? "#fff" : "none"} />
            </button>
          </div>
          
          <div style={{ borderTop: `1px solid ${colors.cream}`, paddingTop: "16px", display: "flex", gap: "18px", flexWrap: "wrap" }}>
            {[["🚚", "Free shipping over PKR 5,000"], ["🔄", "30-day returns"], ["🌱", "Eco packaging"]].map(([ic, lb]) => (
              <div key={lb} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: ".72rem", color: colors.muted }}>
                <span style={{ fontSize: ".9rem" }}>{ic}</span>{lb}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
function PCard({ p, view, delay, onQuickView, inWishlist, onWishlist, inCompare, onCompare, onAddToCart }: any) {
  const [hov, setHov] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdding(true);
    await onAddToCart(p.id, 1);
    setAdding(false);
  };

  if (view === "list") {
    return (
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ display: "flex", background: "#fff", borderRadius: "22px", overflow: "hidden", boxShadow: hov ? "0 16px 50px rgba(56,67,71,.14)" : "0 4px 18px rgba(56,67,71,.07)", transition: "all .35s ease", cursor: "pointer", animation: `fadeUp .5s ${delay}ms ease forwards`, opacity: 0 }}>
        <div style={{ width: "196px", minWidth: "196px", overflow: "hidden", position: "relative" }}>
          <img src={p.primary_image || `https://placehold.co/400x400?text=${p.name}`} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hov ? "scale(1.07)" : "scale(1)", transition: "transform .5s ease" }} />
          {!p.in_stock && <div style={{ position: "absolute", inset: 0, background: "rgba(56,67,71,.45)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ background: "#fff", color: colors.charcoal, fontSize: ".65rem", fontWeight: 700, padding: "5px 12px", borderRadius: "20px" }}>SOLD OUT</span></div>}
        </div>
        <div style={{ flex: 1, padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "5px" }}>
              <span style={{ fontSize: ".63rem", color: colors.olive, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>{p.category_name}</span>
              <button onClick={e => { e.stopPropagation(); onWishlist(p.id); }} style={{ width: "30px", height: "30px", borderRadius: "50%", border: `1px solid ${colors.cream}`, background: inWishlist ? colors.terra : "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: inWishlist ? "#fff" : colors.charcoal }}>{inWishlist ? "♥" : "♡"}</button>
            </div>
            <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.12rem", fontWeight: 700, color: colors.charcoal, marginBottom: "5px" }}>{p.name}</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "7px" }}><Stars n={p.rating || 4} /><span style={{ fontSize: ".68rem", color: colors.muted }}>({p.review_count || 0} reviews)</span></div>
            <p style={{ fontSize: ".84rem", color: colors.muted, lineHeight: 1.6, marginBottom: "10px" }}>{p.description?.substring(0, 120)}...</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "14px", paddingTop: "14px", borderTop: `1px solid ${colors.cream}` }}>
            <div style={{ display: "flex", gap: "7px", alignItems: "baseline" }}>
              <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.25rem", fontWeight: 700, color: colors.olive }}>PKR {p.price?.toLocaleString()}</span>
              {p.prist_price && <span style={{ fontSize: ".77rem", color: "#bbb", textDecoration: "line-through" }}>PKR {p.prist_price?.toLocaleString()}</span>}
            </div>
            <div style={{ display: "flex", gap: "7px" }}>
              <button onClick={e => { e.stopPropagation(); onCompare(p.id); }} style={{ padding: "7px 14px", borderRadius: "10px", border: "2px solid", borderColor: inCompare ? colors.olive : colors.cream, background: inCompare ? colors.olive : "transparent", color: inCompare ? "#fff" : colors.charcoal, fontSize: ".72rem", fontWeight: 700, cursor: "pointer" }}>⇄ {inCompare ? "Remove" : "Compare"}</button>
              <button onClick={e => { e.stopPropagation(); onQuickView(p); }} style={{ padding: "7px 14px", borderRadius: "10px", border: "2px solid", borderColor: colors.cream, background: "transparent", color: colors.charcoal, fontSize: ".72rem", fontWeight: 600, cursor: "pointer" }}>Quick View</button>
              <button onClick={handleAddToCart} disabled={!p.in_stock || adding} style={{ background: adding ? colors.olive : colors.charcoal, color: "#fff", border: "none", borderRadius: "10px", padding: "7px 18px", fontSize: ".72rem", fontWeight: 700, cursor: p.in_stock ? "pointer" : "not-allowed", opacity: p.in_stock ? 1 : 0.5 }}>
                {adding ? "Adding..." : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ borderRadius: "22px", overflow: "hidden", background: "#fff", cursor: "pointer", boxShadow: hov ? "0 24px 60px rgba(56,67,71,.18)" : "0 5px 20px rgba(56,67,71,.06)", transform: hov ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)", transition: "all .42s cubic-bezier(.34,1.56,.64,1)", animation: `fadeUp .55s ${delay}ms ease forwards`, opacity: 0 }}>
      <div style={{ height: "260px", overflow: "hidden", position: "relative" }}>
        <img src={p.primary_image || `https://placehold.co/400x400?text=${p.name}`} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hov ? "scale(1.09)" : "scale(1)", transition: "transform .55s ease" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(56,67,71,.38),transparent 55%)", opacity: hov ? 1 : 0, transition: "opacity .35s" }} />
        {!p.in_stock && <div style={{ position: "absolute", inset: 0, background: "rgba(56,67,71,.42)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ background: "#fff", color: colors.charcoal, fontSize: ".62rem", fontWeight: 700, padding: "4px 11px", borderRadius: "20px" }}>SOLD OUT</span></div>}
        {p.prist_price && p.prist_price > p.price && <div style={{ position: "absolute", top: "10px", left: "10px" }}><BadgePill label="Sale" /></div>}
        <div style={{ position: "absolute", top: "10px", right: "10px", display: "flex", flexDirection: "column", gap: "5px", transform: hov ? "translateX(0)" : "translateX(46px)", opacity: hov ? 1 : 0, transition: "all .35s cubic-bezier(.34,1.56,.64,1)" }}>
          <button onClick={e => { e.stopPropagation(); onWishlist(p.id); }} style={{ width: "32px", height: "32px", borderRadius: "50%", border: "none", background: inWishlist ? colors.terra : "rgba(255,255,255,.92)", cursor: "pointer", color: inWishlist ? "#fff" : colors.charcoal, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,.12)" }}><Heart size={16} fill={inWishlist ? "#fff" : "none"} /></button>
          <button onClick={e => { e.stopPropagation(); onCompare(p.id); }} style={{ width: "32px", height: "32px", borderRadius: "50%", border: "none", background: inCompare ? colors.olive : "rgba(255,255,255,.92)", color: inCompare ? "#fff" : colors.charcoal, fontSize: ".78rem", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,.12)" }}>⇄</button>
        </div>
        <div style={{ position: "absolute", bottom: "10px", left: "10px", right: "10px", display: "flex", gap: "6px", transform: hov ? "translateY(0)" : "translateY(54px)", opacity: hov ? 1 : 0, transition: "all .38s cubic-bezier(.34,1.56,.64,1)" }}>
          <button onClick={e => { e.stopPropagation(); onQuickView(p); }} style={{ flex: 1, background: "rgba(255,255,255,.94)", border: "none", borderRadius: "10px", padding: "8px 0", fontSize: ".71rem", fontWeight: 700, color: colors.charcoal, cursor: "pointer", backdropFilter: "blur(6px)" }}>Quick View</button>
          <button onClick={handleAddToCart} disabled={!p.in_stock || adding} style={{ flex: 1, background: adding ? colors.olive : "rgba(56,67,71,.92)", border: "none", borderRadius: "10px", padding: "8px 0", fontSize: ".71rem", fontWeight: 700, color: "#fff", cursor: p.in_stock ? "pointer" : "not-allowed", backdropFilter: "blur(6px)", opacity: p.in_stock ? 1 : 0.5 }}>
            {adding ? "Adding..." : "+ Add"}
          </button>
        </div>
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ fontSize: ".61rem", color: colors.olive, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", marginBottom: "3px" }}>{p.category_name}</div>
        <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: ".95rem", fontWeight: 600, color: colors.charcoal, marginBottom: "5px", lineHeight: 1.3 }}>{p.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "10px" }}><Stars n={p.rating || 4} /><span style={{ fontSize: ".64rem", color: colors.muted }}>({p.review_count || 0})</span></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "6px", alignItems: "baseline" }}>
            <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.08rem", fontWeight: 700, color: colors.olive }}>PKR {p.price?.toLocaleString()}</span>
            {p.prist_price && <span style={{ fontSize: ".72rem", color: "#bbb", textDecoration: "line-through" }}>PKR {p.prist_price?.toLocaleString()}</span>}
          </div>
          {!p.in_stock && <span style={{ fontSize: ".62rem", color: colors.terra, fontWeight: 700 }}>Out of Stock</span>}
        </div>
      </div>
    </div>
  );
}

// ─── COMPARE BAR ─────────────────────────────────────────────────────────────
function CompareBar({ ids, products, onClear, onGoCompare }: { ids: number[]; products: Product[]; onClear: () => void; onGoCompare: () => void }) {
  if (!ids.length) return null;
  const prods = ids.map(id => products.find(p => p.id === id)).filter(Boolean);
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 8000, background: colors.charcoal, padding: "12px 24px", display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", boxShadow: "0 -8px 40px rgba(56,67,71,.25)", borderTop: `2px solid ${colors.olive}` }}>
      <span style={{ color: "rgba(255,255,255,.65)", fontSize: ".77rem", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", flexShrink: 0 }}>Compare ({ids.length}/{MAX_COMPARE})</span>
      <div style={{ display: "flex", gap: "10px", flex: 1, overflowX: "auto" }}>
        {prods.map(p => p && (
          <div key={p.id} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,.1)", borderRadius: "10px", padding: "6px 12px", whiteSpace: "nowrap", flexShrink: 0 }}>
            <img src={p.primary_image || `https://placehold.co/40x40?text=${p.name}`} style={{ width: "28px", height: "28px", borderRadius: "6px", objectFit: "cover" }} alt={p.name} />
            <span style={{ color: "#fff", fontSize: ".78rem", fontWeight: 600 }}>{p.name}</span>
            <span style={{ color: "rgba(255,255,255,.45)", fontSize: ".73rem" }}>PKR {p.price?.toLocaleString()}</span>
          </div>
        ))}
        {ids.length < MAX_COMPARE && [...Array(MAX_COMPARE - ids.length)].map((_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.05)", border: "1.5px dashed rgba(255,255,255,.2)", borderRadius: "10px", padding: "6px 18px", whiteSpace: "nowrap", flexShrink: 0 }}>
            <span style={{ color: "rgba(255,255,255,.3)", fontSize: ".75rem" }}>+ Add product</span>
          </div>
        ))}
      </div>
      <button onClick={onGoCompare} style={{ background: colors.olive, color: "#fff", border: "none", borderRadius: "30px", padding: "8px 20px", fontSize: ".8rem", fontWeight: 700, cursor: "pointer", flexShrink: 0 }}>Compare Now →</button>
      <button onClick={onClear} style={{ background: "transparent", color: "rgba(255,255,255,.45)", border: "1px solid rgba(255,255,255,.18)", borderRadius: "8px", padding: "6px 12px", fontSize: ".75rem", cursor: "pointer", flexShrink: 0 }}>Clear</button>
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function CategoryPage() {
  const { slug } = useParams();
  const router = useRouter();

  const [category, setCategory] = useState<Category | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("featured");
  const [badgeFilter, setBadgeFilter] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [onlyStock, setOnlyStock] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);
    loadCategoryAndProducts();
    loadWishlist();
    loadCompareFromStorage();
  }, [slug]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const loadCategoryAndProducts = async () => {
    setLoading(true);
    try {
      // Load all categories to find the matching one
      const categoriesRes = await categoryAPI.getAll();
      const categories = categoriesRes.results || categoriesRes || [];
      const foundCategory = categories.find((c: any) => c.slug === slug);
      
      if (foundCategory) {
        setCategory(foundCategory);
        // Load products for this category
        const productsRes = await productAPI.getAll({ category: foundCategory.id, page_size: 100 });
        const products = productsRes.results || productsRes || [];
        // Ensure product fields match local Product type expectations
        const normalized = (products as any[]).map((p) => ({
          ...p,
          prist_price: p.prist_price === undefined ? null : p.prist_price,
        }));
        setAllProducts(normalized as any);
      } else {
        setCategory(null);
        setAllProducts([]);
      }
    } catch (error) {
      console.error("Error loading category:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadWishlist = async () => {
    if (!isLoggedIn) return;
    try {
      const res = await wishlistAPI.getWishlist();
      const items = res.wishlist?.items || [];
      setWishlistIds(items.map((item: any) => item.product?.id));
    } catch (error) {
      console.error("Error loading wishlist:", error);
    }
  };

  const loadCompareFromStorage = () => {
    const stored = localStorage.getItem("compare-products");
    if (stored) {
      setCompareIds(JSON.parse(stored));
    }
  };

  const saveCompareToStorage = (ids: number[]) => {
    localStorage.setItem("compare-products", JSON.stringify(ids));
    setCompareIds(ids);
  };

  const toggleCompare = (id: number) => {
    let newIds: number[];
    if (compareIds.includes(id)) {
      newIds = compareIds.filter(x => x !== id);
      toast.success("Removed from compare");
    } else {
      if (compareIds.length >= MAX_COMPARE) {
        toast.error(`You can compare up to ${MAX_COMPARE} products`);
        return;
      }
      newIds = [...compareIds, id];
      toast.success("Added to compare");
    }
    saveCompareToStorage(newIds);
  };

  const toggleWishlist = async (id: number) => {
    if (!isLoggedIn) {
      toast.error("Please login to add to wishlist");
      return;
    }
    try {
      if (wishlistIds.includes(id)) {
        await wishlistAPI.removeFromWishlist(id);
        setWishlistIds(prev => prev.filter(i => i !== id));
        toast.success("Removed from wishlist");
      } else {
        await wishlistAPI.addToWishlist(id);
        setWishlistIds(prev => [...prev, id]);
        toast.success("Added to wishlist");
      }
    } catch (error) {
      console.error("Error updating wishlist:", error);
      toast.error("Failed to update wishlist");
    }
  };

  const addToCart = async (productId: number, quantity: number) => {
    try {
      await cartAPI.addItem({ product_id: productId, quantity });
      toast.success("Added to cart!");
      setQuickView(null);
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add to cart");
    }
  };

  const filteredProducts = useMemo(() => {
    let r = [...allProducts];
    if (search) {
      r = r.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (badgeFilter === "Sale") {
      r = r.filter(p => p.prist_price && p.prist_price > p.price);
    } else if (badgeFilter === "New") {
      // Assuming products created in last 30 days are "New"
      r = r.filter(p => {
        // This would need a created_at field; for now, just pass through
        return true;
      });
    }
    r = r.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (onlyStock) r = r.filter(p => p.in_stock && p.stock > 0);
    if (minRating > 0) r = r.filter(p => (p.rating || 0) >= minRating);
    
    if (sort === "price-asc") r.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") r.sort((a, b) => b.price - a.price);
    else if (sort === "rating") r.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sort === "newest") r.sort((a, b) => b.id - a.id);
    
    return r;
  }, [allProducts, search, badgeFilter, priceRange, onlyStock, minRating, sort]);

  const activeCount = (badgeFilter !== "All" ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < 200000 ? 1 : 0) + (onlyStock ? 1 : 0) + (minRating > 0 ? 1 : 0);
  const clearFilters = () => {
    setBadgeFilter("All");
    setPriceRange([0, 200000]);
    setOnlyStock(false);
    setMinRating(0);
    setSearch("");
  };
  const currentSortLabel = SORT_OPS.find(s => s.key === sort)?.label || "Featured";

  const inStockCount = allProducts.filter(p => p.in_stock).length;
  const onSaleCount = allProducts.filter(p => p.prist_price && p.prist_price > p.price).length;

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: "48px", height: "48px", border: "3px solid #e8f2e6", borderTopColor: colors.olive, borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        </div>
        <Footer />
      </>
    );
  }

  if (!category) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "40px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: colors.charcoal, marginBottom: "16px" }}>Category Not Found</h2>
          <p style={{ color: colors.muted, marginBottom: "24px" }}>The category you're looking for doesn't exist.</p>
          <Link href="/products">
            <button style={{ background: colors.charcoal, color: "#fff", border: "none", borderRadius: "30px", padding: "12px 28px", cursor: "pointer" }}>Browse All Products</button>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <div style={{ position: "relative", overflow: "hidden", minHeight: "340px" }}>
        <img src={category.image || `https://placehold.co/1200x400?text=${category.name}`} alt={category.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(248,236,222,.95) 0%, rgba(247,245,232,.85) 38%, rgba(234,240,230,.5) 65%, rgba(117,133,69,.25) 100%)" }} />
        <div style={{ position: "absolute", top: "-60px", right: "8%", width: "320px", height: "320px", borderRadius: "50%", border: "2px solid rgba(117,133,69,.12)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-80px", right: "22%", width: "200px", height: "200px", borderRadius: "50%", border: "2px solid rgba(196,164,90,.15)", pointerEvents: "none" }} />

        <div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "52px 28px 48px" }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", gap: "7px", alignItems: "center", fontSize: ".76rem", marginBottom: "20px", animation: "fadeUp .6s ease forwards", opacity: 0 }}>
            <Link href="/" style={{ color: colors.olive, textDecoration: "none", fontWeight: 600 }}>Home</Link>
            <span style={{ color: colors.muted }}>›</span>
            <Link href="/products" style={{ color: colors.olive, textDecoration: "none", fontWeight: 600 }}>Products</Link>
            <span style={{ color: colors.muted }}>›</span>
            <span style={{ color: colors.charcoal, fontWeight: 700 }}>{category.name}</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
            <div style={{ animation: "fadeUp .7s .1s ease forwards", opacity: 0 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", background: "rgba(117,133,69,.14)", borderRadius: "50px", padding: "5px 14px 5px 8px", marginBottom: "16px" }}>
                <span style={{ background: colors.olive, color: "#fff", borderRadius: "50px", padding: "2px 10px", fontSize: ".6rem", fontWeight: 700, letterSpacing: ".1em" }}>CATEGORY</span>
                <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Artisan Goods 2025</span>
              </div>
              <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(2.2rem,4.5vw,3.6rem)", fontWeight: 700, color: colors.charcoal, lineHeight: 1.1, marginBottom: "12px" }}>
                <em style={{ color: colors.olive, fontStyle: "italic" }}>{category.name}</em> Collection
              </h1>
              <p style={{ color: "#6a7275", fontSize: ".96rem", lineHeight: 1.65, maxWidth: "440px" }}>
                {filteredProducts.length} curated {category.name.toLowerCase()} pieces from independent artisan makers.
              </p>
            </div>

            {/* Stat cards */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", animation: "fadeUp .7s .2s ease forwards", opacity: 0 }}>
              {[
                { v: `${allProducts.length}`, l: "Products" },
                { v: `${inStockCount}`, l: "In Stock" },
                { v: `${onSaleCount}`, l: "On Sale" },
              ].map(({ v, l }) => (
                <div key={l} style={{ background: "rgba(255,255,255,.75)", backdropFilter: "blur(12px)", border: "1.5px solid rgba(255,255,255,.8)", borderRadius: "18px", padding: "16px 22px", textAlign: "center", boxShadow: "0 4px 20px rgba(56,67,71,.08)" }}>
                  <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.7rem", fontWeight: 700, color: colors.charcoal, lineHeight: 1 }}>{v}</div>
                  <div style={{ fontSize: ".7rem", color: colors.muted, fontWeight: 600, letterSpacing: ".08em", marginTop: "3px" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick filter strip */}
          <div style={{ display: "flex", gap: "8px", marginTop: "28px", flexWrap: "wrap", animation: "fadeUp .7s .25s ease forwards", opacity: 0 }}>
            <span style={{ fontSize: ".74rem", color: colors.muted, fontWeight: 600, alignSelf: "center" }}>Quick:</span>
            {["Sale", "Under PKR 10k"].map(tag => (
              <button key={tag} onClick={() => {
                if (tag === "Under PKR 10k") { setPriceRange([0, 10000]); }
                else { setBadgeFilter(badgeFilter === "Sale" ? "All" : "Sale"); }
              }} style={{ padding: "6px 16px", borderRadius: "50px", border: "1.5px solid rgba(56,67,71,.2)", background: "rgba(255,255,255,.7)", backdropFilter: "blur(8px)", color: colors.charcoal, fontSize: ".77rem", fontWeight: 600, cursor: "pointer", transition: "all .2s ease", fontFamily: "'DM Sans',sans-serif" }}
                onMouseEnter={e => { e.currentTarget.style.background = colors.charcoal; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = colors.charcoal; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.7)"; e.currentTarget.style.color = colors.charcoal; e.currentTarget.style.borderColor = "rgba(56,67,71,.2)"; }}
              >{tag}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── STICKY BADGE STRIP ── */}
      <div style={{ background: "#fff", borderBottom: `1px solid ${colors.cream}`, padding: "0 28px", position: "sticky", top: scrolled ? 60 : 74, zIndex: 900, transition: "top .4s ease" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", gap: "7px", overflowX: "auto", padding: "13px 0", scrollbarWidth: "none" }}>
          <Link href="/products" style={{ padding: "7px 19px", borderRadius: "50px", border: `2px solid ${colors.cream}`, background: "transparent", color: colors.charcoal, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".81rem", fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0, transition: "all .22s ease", textDecoration: "none" }}>
            ← All Products
          </Link>
          <div style={{ width: "1px", background: colors.cream, flexShrink: 0, margin: "0 4px" }} />
          {["New", "Sale"].map(b => (
            <button key={b} onClick={() => setBadgeFilter(badgeFilter === b ? "All" : b)}
              style={{ padding: "7px 19px", borderRadius: "50px", border: "2px solid", borderColor: badgeFilter === b ? (b === "Sale" ? colors.terra : colors.olive) : colors.cream, background: badgeFilter === b ? (b === "Sale" ? colors.terra : colors.olive) : "transparent", color: badgeFilter === b ? "#fff" : colors.charcoal, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".81rem", fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0, transition: "all .22s ease" }}>
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "28px 28px", paddingBottom: compareIds.length ? "100px" : "28px" }}>
        {/* TOOLBAR */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${category.name}…`}
                style={{ padding: "9px 40px 9px 18px", borderRadius: "50px", border: `2px solid ${colors.cream}`, background: "#fff", fontSize: ".84rem", fontFamily: "'DM Sans',sans-serif", outline: "none", color: colors.charcoal, width: "220px", transition: "border .2s" }}
                onFocus={e => e.currentTarget.style.border = `2px solid ${colors.charcoal}`}
                onBlur={e => e.currentTarget.style.border = `2px solid ${colors.cream}`}
              />
              <span style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", opacity: .4, fontSize: ".9rem" }}>🔍</span>
            </div>
            <button onClick={() => setDrawerOpen(true)} style={{ display: "flex", alignItems: "center", gap: "7px", padding: "9px 18px", borderRadius: "50px", border: "2px solid", borderColor: activeCount > 0 ? colors.charcoal : colors.cream, background: activeCount > 0 ? colors.charcoal : "transparent", color: activeCount > 0 ? "#fff" : colors.charcoal, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", fontWeight: 600, transition: "all .22s ease" }}>
              ⚙ Filters{activeCount > 0 && <span style={{ background: "rgba(255,255,255,.3)", borderRadius: "50px", padding: "0 7px", fontSize: ".69rem", fontWeight: 700 }}>{activeCount}</span>}
            </button>
            <span style={{ fontSize: ".82rem", color: colors.muted }}><strong style={{ color: colors.charcoal }}>{filteredProducts.length}</strong> results</span>
            {badgeFilter !== "All" && <FilterChip label={badgeFilter} onRemove={() => setBadgeFilter("All")} />}
            {(priceRange[0] > 0 || priceRange[1] < 200000) && <FilterChip label={`PKR ${priceRange[0].toLocaleString()}–${priceRange[1].toLocaleString()}`} onRemove={() => setPriceRange([0, 200000])} />}
            {onlyStock && <FilterChip label="In Stock" onRemove={() => setOnlyStock(false)} />}
            {minRating > 0 && <FilterChip label={`${minRating}+ Stars`} onRemove={() => setMinRating(0)} />}
            {activeCount > 0 && <button onClick={clearFilters} style={{ background: "transparent", border: "none", color: colors.terra, fontSize: ".78rem", fontWeight: 700, cursor: "pointer", textDecoration: "underline", fontFamily: "'DM Sans',sans-serif" }}>Clear all</button>}
          </div>
          <div style={{ display: "flex", gap: "9px", alignItems: "center" }}>
            {/* Sort */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setSortOpen(o => !o)} style={{ display: "flex", alignItems: "center", gap: "7px", padding: "9px 16px", borderRadius: "50px", border: `2px solid ${colors.cream}`, background: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".82rem", fontWeight: 600, color: colors.charcoal, whiteSpace: "nowrap" }}>
                ↕ {currentSortLabel} <span style={{ fontSize: ".68rem", opacity: .5, transform: sortOpen ? "rotate(180deg)" : "rotate(0)", display: "inline-block", transition: "transform .2s" }}>▼</span>
              </button>
              {sortOpen && (
                <div onClick={() => setSortOpen(false)} style={{ position: "absolute", top: "calc(100% + 7px)", right: 0, background: "#fff", borderRadius: "16px", boxShadow: "0 12px 40px rgba(56,67,71,.14)", border: `1px solid ${colors.cream}`, overflow: "hidden", zIndex: 500, minWidth: "195px", animation: "scaleIn .2s ease" }}>
                  {SORT_OPS.map(op => (
                    <button key={op.key} onClick={() => setSort(op.key)} style={{ display: "block", width: "100%", padding: "10px 16px", border: "none", background: sort === op.key ? colors.ivory : "transparent", color: sort === op.key ? colors.olive : colors.charcoal, textAlign: "left", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".84rem", fontWeight: sort === op.key ? 700 : 500 }}>
                      {sort === op.key ? "✓ " : ""}{op.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* View toggle */}
            <div style={{ display: "flex", border: `2px solid ${colors.cream}`, borderRadius: "12px", overflow: "hidden", background: "#fff" }}>
              {(["grid", "list"] as const).map(v => (
                <button key={v} onClick={() => setView(v)} style={{ padding: "7px 12px", border: "none", background: view === v ? colors.charcoal : "transparent", color: view === v ? "#fff" : colors.charcoal, cursor: "pointer", fontSize: "1rem", transition: "all .2s" }}>
                  {v === "grid" ? "⊞" : "≡"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TWO-COL */}
        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "32px", alignItems: "start" }} className="main-grid">
          {/* Sidebar */}
          <aside className="side-desk" style={{ background: "#fff", borderRadius: "24px", padding: "24px", boxShadow: "0 4px 22px rgba(56,67,71,.07)", position: "sticky", top: "120px" }}>
            <Sidebar 
              badgeFilter={badgeFilter} 
              setBadgeFilter={setBadgeFilter} 
              priceRange={priceRange} 
              setPriceRange={setPriceRange} 
              onlyStock={onlyStock} 
              setOnlyStock={setOnlyStock} 
              onClear={clearFilters} 
              activeCount={activeCount}
              minRating={minRating}
              setMinRating={setMinRating}
            />
          </aside>
          
          {/* Products */}
          <div>
            {filteredProducts.length === 0 ? (
              <div style={{ textAlign: "center", padding: "70px 20px", animation: "fadeIn .5s ease" }}>
                <div style={{ fontSize: "3.5rem", marginBottom: "14px" }}>🔍</div>
                <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.35rem", fontWeight: 700, color: colors.charcoal, marginBottom: "7px" }}>No products found</h3>
                <p style={{ color: colors.muted, marginBottom: "18px" }}>Try adjusting your filters or search query.</p>
                <button onClick={clearFilters} style={{ background: colors.charcoal, color: "#fff", border: "none", borderRadius: "50px", padding: "12px 28px", fontFamily: "'DM Sans',sans-serif", fontSize: ".88rem", fontWeight: 700, cursor: "pointer" }}>Clear Filters</button>
              </div>
            ) : (
              <div style={{ display: view === "grid" ? "grid" : "flex", gridTemplateColumns: view === "grid" ? "repeat(auto-fill,minmax(280px,1fr))" : undefined, gap: "24px", flexDirection: view === "list" ? "column" : undefined }}>
                {filteredProducts.map((p, i) => (
                  <PCard 
                    key={p.id} 
                    p={p} 
                    view={view} 
                    delay={i * 40} 
                    onQuickView={setQuickView}
                    inWishlist={wishlistIds.includes(p.id)}
                    onWishlist={toggleWishlist}
                    inCompare={compareIds.includes(p.id)}
                    onCompare={toggleCompare}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── FILTER DRAWER ── */}
      {drawerOpen && (
        <>
          <div onClick={() => setDrawerOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(56,67,71,.5)", backdropFilter: "blur(4px)", zIndex: 7000, animation: "fadeIn .25s ease" }} />
          <div style={{ position: "fixed", left: 0, top: 0, bottom: 0, width: "min(340px,95vw)", background: "#fff", zIndex: 7001, overflowY: "auto", animation: "slideIn .35s cubic-bezier(.34,1.2,.64,1)", boxShadow: "12px 0 60px rgba(56,67,71,.18)", padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
              <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.2rem", fontWeight: 700, color: colors.charcoal }}>Filters</h3>
              <button onClick={() => setDrawerOpen(false)} style={{ width: "34px", height: "34px", borderRadius: "50%", border: "none", background: colors.cream, fontSize: "1.1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: colors.charcoal }}>×</button>
            </div>
            <Sidebar 
              badgeFilter={badgeFilter} 
              setBadgeFilter={setBadgeFilter} 
              priceRange={priceRange} 
              setPriceRange={setPriceRange} 
              onlyStock={onlyStock} 
              setOnlyStock={setOnlyStock} 
              onClear={clearFilters} 
              activeCount={activeCount}
              minRating={minRating}
              setMinRating={setMinRating}
            />
            <div style={{ marginTop: "22px", display: "flex", gap: "10px" }}>
              <button onClick={clearFilters} style={{ flex: 1, background: "transparent", border: `2px solid ${colors.cream}`, borderRadius: "12px", padding: "11px", fontFamily: "'DM Sans',sans-serif", fontSize: ".85rem", fontWeight: 700, cursor: "pointer", color: colors.charcoal }}>Clear All</button>
              <button onClick={() => setDrawerOpen(false)} style={{ flex: 1, background: colors.charcoal, border: "none", borderRadius: "12px", padding: "11px", fontFamily: "'DM Sans',sans-serif", fontSize: ".85rem", fontWeight: 700, cursor: "pointer", color: "#fff" }}>Show {filteredProducts.length} Results</button>
            </div>
          </div>
        </>
      )}

      {/* ── QUICK VIEW ── */}
      {quickView && (
        <QuickViewModal 
          p={quickView} 
          onClose={() => setQuickView(null)} 
          onAddToCart={addToCart}
          onWishlist={toggleWishlist}
          inWishlist={wishlistIds.includes(quickView.id)}
        />
      )}

      {/* ── COMPARE BAR ── */}
      <CompareBar ids={compareIds} products={allProducts} onClear={() => saveCompareToStorage([])} onGoCompare={() => router.push(`/compare?ids=${compareIds.join(',')}`)} />

      {/* ── CTA SECTION ── */}
      <section style={{ padding: "64px 28px", background: `linear-gradient(135deg, ${colors.charcoal}, #4a5a60)`, textAlign: "center", marginTop: "20px" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.6rem,3vw,2.2rem)", color: "#fff", marginBottom: "12px" }}>Discover More from {category.name}</h2>
          <p style={{ color: "rgba(255,255,255,.65)", marginBottom: "26px", lineHeight: 1.65 }}>Explore our carefully curated selection of artisan-crafted items for every style and occasion.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/products">
              <button style={{ background: "#fff", color: colors.charcoal, border: "none", borderRadius: "50px", padding: "14px 36px", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: ".92rem", cursor: "pointer", transition: "all .25s ease" }}
                onMouseEnter={e => { e.currentTarget.style.background = colors.cream; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.transform = "translateY(0)"; }}
              >View All Products →</button>
            </Link>
            <Link href="/contact">
              <button style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,.4)", borderRadius: "50px", padding: "14px 36px", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: ".92rem", cursor: "pointer", transition: "all .25s ease" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#fff"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.4)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >Contact Us</button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(26px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(.92); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .main-grid {
            grid-template-columns: 1fr !important;
          }
          .side-desk {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}