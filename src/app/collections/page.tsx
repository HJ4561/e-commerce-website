// src/app/collections/page.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categoryAPI, productAPI } from "@/lib/api";

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function Stars({ n, sz = ".72rem" }: { n: number; sz?: string }) {
  return <span style={{ color: "#c4a45a", fontSize: sz }}>{"★".repeat(Math.floor(n))}{"☆".repeat(5 - Math.floor(n))}</span>;
}

// ─── COLLECTION CARD ─────────────────────────────────────────────────────────
function CollectionCard({ cat, products, index }: { cat: any; products: any[]; index: number }) {
  const [hov, setHov] = useState(false);

  // Derive stats from actual products
  const catProducts = products.filter((p: any) => p.category_id === cat.id || p.category_name === cat.name);
  const inStock = catProducts.filter((p: any) => p.in_stock !== false && p.stock > 0).length;
  const onSale = catProducts.filter((p: any) => p.prist_price && p.prist_price > p.price).length;
  const topRated = catProducts.length > 0 ? catProducts.reduce((best: any, p: any) => (!best || (p.rating || 0) > (best.rating || 0) ? p : best), null) : null;
  const avgPrice = catProducts.length
    ? Math.round(catProducts.reduce((s: number, p: any) => s + parseFloat(p.price), 0) / catProducts.length)
    : 0;

  return (
    <Link href={`/category/${cat.slug || cat.id}`} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          borderRadius: "28px",
          overflow: "hidden",
          cursor: "pointer",
          background: "#fff",
          boxShadow: hov ? "0 28px 70px rgba(56,67,71,.18)" : "0 5px 24px rgba(56,67,71,.07)",
          transform: hov ? "translateY(-10px) scale(1.01)" : "translateY(0) scale(1)",
          transition: "all .45s cubic-bezier(.34,1.56,.64,1)",
          animation: `fadeUp .6s ${index * 90}ms ease forwards`,
          opacity: 0,
        }}
      >
        {/* Image */}
        <div style={{ height: "260px", overflow: "hidden", position: "relative" }}>
          <img
            src={cat.image || cat.img || `https://placehold.co/600x400?text=${encodeURIComponent(cat.name)}`}
            alt={cat.name}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              transform: hov ? "scale(1.1)" : "scale(1)",
              transition: "transform .6s ease",
            }}
          />
          {/* Gradient overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(56,67,71,.72) 0%, rgba(56,67,71,.2) 45%, transparent 70%)",
          }} />
          {/* Stats overlay bottom */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            padding: "20px 22px 18px",
            display: "flex", alignItems: "flex-end", justifyContent: "space-between",
          }}>
            <div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                background: "rgba(117,133,69,.85)", borderRadius: "50px",
                padding: "3px 12px", marginBottom: "8px", backdropFilter: "blur(8px)",
              }}>
                <span style={{ fontSize: ".6rem", color: "#fff", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" as const }}>Collection</span>
              </div>
              <h3 style={{
                fontFamily: "'Playfair Display',Georgia,serif",
                fontSize: "1.55rem", fontWeight: 700, color: "#fff", lineHeight: 1.1,
              }}>{cat.name}</h3>
            </div>
            <div style={{
              background: "rgba(255,255,255,.15)", backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,.25)", borderRadius: "14px",
              padding: "8px 14px", textAlign: "center",
            }}>
              <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.3rem", fontWeight: 700, color: "#fff", lineHeight: 1 }}>{catProducts.length}</div>
              <div style={{ fontSize: ".6rem", color: "rgba(255,255,255,.75)", fontWeight: 600, letterSpacing: ".06em", marginTop: "2px" }}>ITEMS</div>
            </div>
          </div>
          {/* Hover CTA */}
          <div style={{
            position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
            opacity: hov ? 1 : 0, transition: "opacity .3s ease",
            pointerEvents: "none",
          }}>
            <div style={{
              background: "rgba(255,255,255,.95)", backdropFilter: "blur(10px)",
              borderRadius: "50px", padding: "11px 28px",
              fontSize: ".82rem", fontWeight: 700, color: "var(--charcoal)",
              letterSpacing: ".04em", fontFamily: "'DM Sans',sans-serif",
              boxShadow: "0 8px 30px rgba(56,67,71,.2)",
            }}>
              Shop Collection →
            </div>
          </div>
        </div>

        {/* Card body */}
        <div style={{ padding: "18px 22px 20px" }}>
          {/* Mini stats row */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
            {[
              { label: "In Stock", value: inStock, color: "var(--olive)" },
              { label: "On Sale",  value: onSale,  color: "#c4583a" },
              { label: "Avg Price", value: `PKR ${avgPrice.toLocaleString()}`, color: "var(--charcoal)" },
            ].map(({ label, value, color }) => (
              <div key={label} style={{
                flex: 1, background: "var(--ivory)", borderRadius: "10px",
                padding: "8px 10px", textAlign: "center",
              }}>
                <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1rem", fontWeight: 700, color }}>{value}</div>
                <div style={{ fontSize: ".6rem", color: "var(--muted)", fontWeight: 600, letterSpacing: ".06em", marginTop: "2px" }}>{label.toUpperCase()}</div>
              </div>
            ))}
          </div>

          {/* Top rated product teaser */}
          {topRated && (
            <div style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 12px", background: "var(--cream)", borderRadius: "12px",
              marginBottom: "14px",
            }}>
              <img src={topRated.primary_image || `https://placehold.co/600x400?text=${encodeURIComponent(topRated.name)}`} alt={topRated.name} style={{ width: "36px", height: "36px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: ".62rem", color: "var(--olive)", fontWeight: 700, letterSpacing: ".08em", marginBottom: "2px" }}>TOP RATED</div>
                <div style={{ fontSize: ".8rem", fontWeight: 600, color: "var(--charcoal)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{topRated.name}</div>
              </div>
              <div style={{ flexShrink: 0, marginLeft: "auto", textAlign: "right" }}>
                <Stars n={topRated.rating || 4} sz=".62rem" />
                <div style={{ fontSize: ".62rem", color: "var(--muted)" }}>{topRated.rating || 4}</div>
              </div>
            </div>
          )}

          {/* CTA row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: ".82rem", color: "var(--muted)", fontWeight: 500 }}>
              {catProducts.length} products
            </span>
            <div style={{
              display: "flex", alignItems: "center", gap: "5px",
              fontSize: ".8rem", fontWeight: 700, color: "var(--olive)",
              fontFamily: "'DM Sans',sans-serif",
              transform: hov ? "translateX(4px)" : "translateX(0)",
              transition: "transform .3s ease",
            }}>
              Explore →
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────────────────────────
export default function CollectionsPage() {
  const [scrolled, setScrolled] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load categories from API
      const categoriesResponse = await categoryAPI.getAll();
      // Handle different response formats
      const categoriesData = categoriesResponse.results || categoriesResponse || [];
      setCategories(categoriesData);

      // Load all products to calculate stats
      const productsResponse = await productAPI.getAll({ page_size: 100 });
      // Handle different response formats
      const productsData = productsResponse.results || productsResponse || [];
      setAllProducts(productsData);
    } catch (error) {
      console.error("Error loading collections data:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalProducts = allProducts.length;
  const totalInStock = allProducts.filter((p: any) => p.in_stock !== false && p.stock > 0).length;
  const totalOnSale = allProducts.filter((p: any) => p.prist_price && p.prist_price > p.price).length;

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "48px", height: "48px", border: "3px solid var(--cream)", borderTopColor: "var(--olive)", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{--cream:#f8ecde;--ivory:#f7f5e8;--charcoal:#384347;--olive:#758545;--olive2:#8fa35a;--gold:#c4a45a;--muted:#8a9094}
        html{scroll-behavior:smooth}
        body{font-family:'DM Sans',sans-serif;background:var(--ivory);color:var(--charcoal);overflow-x:hidden}
        @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes marqL{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:var(--ivory)}
        ::-webkit-scrollbar-thumb{background:var(--charcoal);border-radius:3px}
      `}</style>

      <Navbar />

      {/* ── HERO ── */}
      <div style={{ position: "relative", overflow: "hidden", background: "var(--ivory)" }}>
        {/* Decorative background shapes */}
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "500px", height: "500px", borderRadius: "50%", border: "2px solid rgba(117,133,69,.1)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-100px", left: "5%", width: "300px", height: "300px", borderRadius: "50%", border: "2px solid rgba(196,164,90,.12)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "30px", left: "50%", width: "1px", height: "80%", background: "linear-gradient(to bottom,transparent,rgba(117,133,69,.15),transparent)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "72px 28px 56px", position: "relative" }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", gap: "7px", alignItems: "center", fontSize: ".76rem", marginBottom: "28px", animation: "fadeUp .5s ease forwards", opacity: 0 }}>
            <Link href="/" style={{ color: "var(--olive)", textDecoration: "none", fontWeight: 600 }}>Home</Link>
            <span style={{ color: "var(--muted)" }}>›</span>
            <span style={{ color: "var(--charcoal)", fontWeight: 700 }}>Collections</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "32px" }}>
            {/* Left: headline */}
            <div style={{ maxWidth: "580px", animation: "fadeUp .6s .08s ease forwards", opacity: 0 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", background: "rgba(117,133,69,.12)", borderRadius: "50px", padding: "5px 14px 5px 8px", marginBottom: "18px" }}>
                <span style={{ background: "var(--olive)", color: "#fff", borderRadius: "50px", padding: "2px 10px", fontSize: ".6rem", fontWeight: 700, letterSpacing: ".1em" }}>SHOP</span>
                <span style={{ fontSize: ".74rem", color: "var(--olive)", fontWeight: 600 }}>Artisan Collections 2025</span>
              </div>
              <h1 style={{
                fontFamily: "'Playfair Display',Georgia,serif",
                fontSize: "clamp(2.4rem,5vw,4rem)", fontWeight: 700,
                color: "var(--charcoal)", lineHeight: 1.08, marginBottom: "16px",
              }}>
                Shop by<br /><em style={{ color: "var(--olive)", fontStyle: "italic" }}>Collection</em>
              </h1>
              <p style={{ color: "#6a7275", fontSize: ".97rem", lineHeight: 1.7, maxWidth: "460px" }}>
                Thoughtfully curated collections, each designed to bring beauty and intention to your everyday life — crafted by independent makers.
              </p>
            </div>

            {/* Right: stats */}
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", animation: "fadeUp .6s .18s ease forwards", opacity: 0 }}>
              {[
                { v: `${categories.length}`,   l: "Collections"   },
                { v: `${totalProducts}`, l: "Total Products" },
                { v: `${totalInStock}`,  l: "In Stock"       },
                { v: `${totalOnSale}`,   l: "On Sale"        },
              ].map(({ v, l }) => (
                <div key={l} style={{
                  background: "#fff", border: "1.5px solid var(--cream)",
                  borderRadius: "18px", padding: "16px 22px", textAlign: "center",
                  boxShadow: "0 4px 18px rgba(56,67,71,.06)",
                }}>
                  <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.7rem", fontWeight: 700, color: "var(--charcoal)", lineHeight: 1 }}>{v}</div>
                  <div style={{ fontSize: ".68rem", color: "var(--muted)", fontWeight: 600, letterSpacing: ".08em", marginTop: "4px" }}>{l.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div style={{ overflow: "hidden", borderTop: "1px solid var(--cream)", borderBottom: "1px solid var(--cream)", padding: "12px 0", background: "var(--cream)" }}>
          <div style={{ display: "flex", gap: "0", animation: "marqL 22s linear infinite", width: "max-content" }}>
            {[...Array(2)].map((_, rep) => (
              <div key={rep} style={{ display: "flex", gap: "0" }}>
                {[...categories, ...categories].map((cat: any, i: number) => (
                  <span key={`${rep}-${i}`} style={{ fontSize: ".72rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase" as const, color: "var(--charcoal)", padding: "0 28px", opacity: .55, whiteSpace: "nowrap", borderRight: "1px solid rgba(56,67,71,.15)" }}>
                    {cat.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── COLLECTIONS GRID ── */}
      <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "56px 28px 64px" }}>
        {/* Section label */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px", flexWrap: "wrap", gap: "14px" }}>
          <div>
            <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" as const, color: "var(--olive)", marginBottom: "4px" }}>Browse</div>
            <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.6rem", fontWeight: 700, color: "var(--charcoal)" }}>All Collections</h2>
          </div>
          <Link href="/products" style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 22px", borderRadius: "50px", border: "2px solid var(--charcoal)", background: "transparent", color: "var(--charcoal)", textDecoration: "none", fontSize: ".83rem", fontWeight: 700, fontFamily: "'DM Sans',sans-serif", transition: "all .22s ease" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--charcoal)"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--charcoal)"; }}
          >
            View All Products →
          </Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "28px" }}>
          {categories.map((cat: any, i: number) => (
            <CollectionCard key={cat.id} cat={cat} products={allProducts} index={i} />
          ))}
        </div>
      </div>

      {/* ── CTA ── */}
      <section style={{ padding: "64px 28px", background: "linear-gradient(135deg,var(--charcoal),#4a5a60)", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.6rem,3vw,2.2rem)", color: "#fff", marginBottom: "12px" }}>
            Can't Find What You're Looking For?
          </h2>
          <p style={{ color: "rgba(255,255,255,.65)", marginBottom: "26px", lineHeight: 1.65 }}>
            Our team personally curates every product. Reach out and we'll help you find the perfect piece.
          </p>
          <Link href="/contact">
            <button style={{ background: "#fff", color: "var(--charcoal)", border: "none", borderRadius: "50px", padding: "14px 36px", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: ".92rem", cursor: "pointer", transition: "all .25s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--cream)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#fff"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
            >Contact Us →</button>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}