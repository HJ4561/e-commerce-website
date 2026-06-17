// app/page.tsx – Botanica Vivid Theme with API Integration
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Stars from "@/components/Stars";
import ProductCard from "@/components/ProductCard";
import ChatbotWidget from "@/components/ChatbotWidget";
import { productAPI, categoryAPI } from "@/lib/api";
import {
  BadgeCheck,
  HandHeart,
  RefreshCcw,
  Truck,
  Gift,
  Leaf,
  Sparkles,
  PenTool,
  Flower2,
} from "lucide-react";
import {
  HERO_IMG,
  HERO_IMG2,
  HERO_IMG3,
  LOOP_IMGS,
  LOGOS,
  TESTIMONIALS,
  PRODUCT_IMGS,
} from "@/lib/data";

// ─── ANNOUNCEMENT BAR ────────────────────────────────────────────────────────
function AnnouncementBar() {
  return (
    <div style={{
      background: "var(--fern-deep)",
      padding: "10px 0",
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
      <div style={{
        display: "flex",
        animation: "marqueeScroll 28s linear infinite",
        width: "max-content",
        whiteSpace: "nowrap",
      }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.animationPlayState = "paused"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.animationPlayState = "running"; }}
      >
        {[...Array(3)].map((_, i) => (
          <div key={i} style={{
            display: "inline-flex", alignItems: "center", gap: "32px",
            padding: "0 40px",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "0.74rem", fontWeight: 600, letterSpacing: "0.07em", color: "#d0edda",
          }}>
            {[
              { text: "Free Shipping Over PKR 5,000" },
              { text: null },
              { text: "Handcrafted With Love" },
              { text: null },
              { text: "30-Day Returns" },
              { text: null },
              { text: "New Arrivals Weekly" },
              { text: null },
              { text: "Eco-Friendly Packaging" },
            ].map((item, j) =>
              item.text === null
                ? <span key={j} style={{ opacity: 0.35, fontSize: ".65rem", color: "var(--fern-light)" }}>✦</span>
                : <span key={j}>{item.text}</span>
            )}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 0, left: 0, width: "60px", height: "100%", background: "linear-gradient(to right, var(--fern-deep), transparent)", pointerEvents: "none", zIndex: 2 }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: "60px", height: "100%", background: "linear-gradient(to left, var(--fern-deep), transparent)", pointerEvents: "none", zIndex: 2 }} />
    </div>
  );
}

export default function HomePage() {
  const [heroIn, setHeroIn] = useState(false);
  const [activeCat, setActiveCat] = useState(0);
  const [activeTab, setActiveTab] = useState("All");
  const [testi, setTesti] = useState(0);
  
  // API States
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryProducts, setCategoryProducts] = useState<any[]>([]);

  useEffect(() => {
    const t = setTimeout(() => setHeroIn(true), 80);
    const ti = setInterval(() => setTesti(p => (p + 1) % TESTIMONIALS.length), 4500);
    loadData();
    return () => { clearTimeout(t); clearInterval(ti); };
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load categories
      const categoriesRes = await categoryAPI.getAll();
      const catsData = categoriesRes.results || categoriesRes || [];
      setCategories(catsData);

      // Load featured products
      const featuredRes = await productAPI.getFeatured();
      const featuredData = featuredRes.results || featuredRes || [];
      setFeaturedProducts(featuredData.slice(0, 6));

      // Load all products for filtering
      const productsRes = await productAPI.getAll({ page_size: 20 });
      const productsData = productsRes.results || productsRes || [];
      setProducts(productsData);

    } catch (error) {
      console.error("Error loading homepage data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load products by category for the category section
  useEffect(() => {
    if (categories.length > 0 && categories[activeCat]) {
      loadCategoryProducts(categories[activeCat].id);
    }
  }, [activeCat, categories]);

  const loadCategoryProducts = async (categoryId: number) => {
    try {
      const res = await productAPI.getAll({ category: categoryId, page_size: 8 });
      const data = res.results || res || [];
      setCategoryProducts(data);
    } catch (error) {
      console.error("Error loading category products:", error);
    }
  };

  // Filter products by tab
  const getFilteredProducts = () => {
    if (activeTab === "All") return featuredProducts;
    const category = categories.find(c => c.name === activeTab);
    if (category) {
      return featuredProducts.filter(p => p.category_id === category.id || p.category_name === activeTab);
    }
    return featuredProducts;
  };

  const filteredProducts = getFilteredProducts();

  // Map categories with icons (using real categories)
  const categoriesWithIcons = categories.map((cat, index) => ({
    ...cat,
    icon: [<PenTool size={22} strokeWidth={1.8} />, <Flower2 size={22} strokeWidth={1.8} />, <Leaf size={22} strokeWidth={1.8} />, <Sparkles size={22} strokeWidth={1.8} />, <PenTool size={22} strokeWidth={1.8} />, <Flower2 size={22} strokeWidth={1.8} />][index % 6],
    image: cat.image || `https://placehold.co/600x400?text=${cat.name}`,
    count: cat.product_count || 0,
  }));

  const tabs = ["All", ...categories.slice(0, 5).map(c => c.name)];

  // Format price function
  const formatPrice = (price: any): string => {
    if (!price) return '0';
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return numPrice.toLocaleString();
  };

  if (loading) {
    return (
      <>
        <AnnouncementBar />
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "48px", height: "48px", border: "3px solid #e8f2e6", borderTopColor: "#758545", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        </div>
        <Footer />
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </>
    );
  }

  return (
    <>
      <ChatbotWidget />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Instrument+Serif:ital@0;1&display=swap');

        :root {
          --bg-primary:    #f2f7f1;
          --bg-secondary:  #e8f2e6;
          --bg-card:       #ffffff;
          --bg-elevated:   #fdfffe;
          --bg-dark:       #0d1f12;
          --bg-dark-2:     #152b1a;
          --fern:          #1f7a3e;
          --fern-light:    #3da35f;
          --fern-pale:     #d0edda;
          --fern-deep:     #145a2e;
          --terra:         #e84c1e;
          --terra-light:   #f07550;
          --terra-pale:    #fde8e0;
          --terra-deep:    #b33610;
          --saffron:       #e6900a;
          --saffron-light: #f4b03f;
          --saffron-pale:  #fef2d8;
          --ink:           #0c1c10;
          --ink-mid:       #2b4030;
          --ink-soft:      #4a6454;
          --ink-mute:      #7a9485;
          --cream:         #f9f4ed;
          --linen:         #ecdfd1;
          --chalk:         #fafdf9;
          --stone:         #a0b5a6;
          --text-primary:  #0c1c10;
          --text-secondary:#2b4030;
          --text-muted:    #527060;
          --text-light:    #90b09a;
          --border-light:  #c8dfcc;
          --border-mid:    #a8c8ae;
          --border-focus:  #1f7a3e;
          --shadow-xs: 0 1px 3px rgba(12,28,16,0.08);
          --shadow-sm: 0 2px 8px rgba(12,28,16,0.09), 0 1px 2px rgba(12,28,16,0.05);
          --shadow-md: 0 6px 24px rgba(12,28,16,0.11), 0 2px 6px rgba(12,28,16,0.06);
          --shadow-lg: 0 16px 48px rgba(12,28,16,0.14), 0 4px 12px rgba(12,28,16,0.07);
          --shadow-xl: 0 32px 80px rgba(12,28,16,0.18), 0 8px 24px rgba(12,28,16,0.09);
          --r-sm: 8px; --r-md: 14px; --r-lg: 20px; --r-xl: 28px; --r-2xl: 40px; --r-pill: 999px;
        }

        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: var(--bg-primary);
          color: var(--text-primary);
        }
        h1, h2, h3, h4 {
          font-family: 'Fraunces', serif;
          font-weight: 400;
          letter-spacing: -0.02em;
        }

        @keyframes fadeUp  { from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn  { from{opacity:0}to{opacity:1} }
        @keyframes float   { 0%,100%{transform:translateY(0) rotate(-0.5deg)}50%{transform:translateY(-12px) rotate(0.5deg)} }
        @keyframes float2  { 0%,100%{transform:translateY(0)}55%{transform:translateY(-8px)} }
        @keyframes marqL   { 0%{transform:translateX(0)}100%{transform:translateX(-50%)} }
        @keyframes marqR   { 0%{transform:translateX(-50%)}100%{transform:translateX(0)} }
        @keyframes scaleIn { from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)} }
        @keyframes slideL  { from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:translateX(0)} }
        @keyframes slideR  { from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)} }

        .hero-in .hl{animation:slideL .8s cubic-bezier(.22,1,.36,1) forwards}
        .hero-in .hs{animation:slideL .8s .12s cubic-bezier(.22,1,.36,1) forwards}
        .hero-in .hc{animation:fadeUp .8s .25s ease forwards}
        .hero-in .hv{animation:slideR .8s .08s cubic-bezier(.22,1,.36,1) forwards}
        .hl,.hs,.hc,.hv{opacity:0}

        .tab-btn {
          padding: 9px 22px;
          border-radius: 999px;
          border: 1.5px solid var(--border-light);
          background: var(--bg-card);
          color: var(--text-muted);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: .8rem;
          font-weight: 500;
          cursor: pointer;
          letter-spacing: .02em;
          transition: all .22s ease;
          box-shadow: var(--shadow-xs);
        }
        .tab-btn.on {
          background: var(--fern);
          color: #fff;
          border-color: var(--fern);
          box-shadow: 0 4px 18px rgba(31,122,62,0.35);
        }
        .tab-btn:hover:not(.on) {
          background: var(--fern-pale);
          border-color: var(--fern-light);
          color: var(--fern-deep);
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg-secondary); }
        ::-webkit-scrollbar-thumb { background: var(--fern-pale); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--fern-light); }

        @media(max-width:900px){
          .hgrid{grid-template-columns:1fr!important}
          .hv{display:none!important}
          .stat4{grid-template-columns:repeat(2,1fr)!important}
          .cgrid{grid-template-columns:1fr!important}
          .cthumb{grid-template-columns:repeat(3,1fr)!important}
          .bento{grid-template-columns:1fr 1fr!important}
          .bento .big{grid-column:1/span 2!important}
          .bento .wide{grid-column:1/span 2!important}
          .navlinks{display:none!important}
        }
        @media(max-width:580px){
          .bento{grid-template-columns:1fr!important}
          .bento .big,.bento .wide{grid-column:1!important}
          .cthumb{grid-template-columns:repeat(2,1fr)!important}
        }
      `}</style>

      <AnnouncementBar />
      <Navbar />

      {/* ─────────────── HERO ─────────────── */}
      <section className={heroIn ? "hero-in" : ""} style={{
        minHeight: "92vh",
        background: "linear-gradient(145deg, #f2f7f1 0%, #e8f2e6 50%, #d8edda 100%)",
        padding: "72px 28px 90px",
        display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* Bold botanical orbs */}
        <div style={{ position: "absolute", top: "5%", right: "4%", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(circle, rgba(31,122,62,0.12), transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "4%", left: "2%", width: "380px", height: "380px", borderRadius: "50%", background: "radial-gradient(circle, rgba(232,76,30,0.09), transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "42%", left: "36%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230,144,10,0.07), transparent 65%)", pointerEvents: "none" }} />
        {/* Grid texture */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(31,122,62,0.06) 1px, transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }} className="hgrid">
          <div>
            <div className="hl" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "var(--fern-pale)", border: "1.5px solid rgba(31,122,62,0.25)", borderRadius: "999px", padding: "7px 18px 7px 10px", marginBottom: "28px" }}>
              <span style={{ background: "var(--fern)", color: "#fff", borderRadius: "999px", padding: "3px 12px", fontSize: ".62rem", fontWeight: 700, letterSpacing: ".1em" }}>NEW</span>
              <span style={{ fontSize: ".75rem", color: "var(--fern-deep)", fontWeight: 600, letterSpacing: ".03em" }}>Summer Collection 2025</span>
            </div>

            <h1 className="hl" style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2.9rem,5.2vw,5.4rem)", fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.04, marginBottom: "24px" }}>
              Discover<br />
              <em style={{ fontStyle: "italic", color: "var(--terra)" }}>Artisan</em><br />
              Goods for Life
            </h1>

            <p className="hs" style={{ fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "40px", maxWidth: "430px" }}>
              Curated products from independent makers — each piece tells a story of craft, care, and conscious living.
            </p>

            <div className="hc" style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "50px" }}>
              <Link href="/products">
                <button style={{
                  background: "var(--fern)",
                  color: "#fff", border: "none", borderRadius: "999px",
                  padding: "16px 40px", fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: ".92rem", fontWeight: 600, cursor: "pointer",
                  letterSpacing: ".02em", boxShadow: "0 4px 22px rgba(31,122,62,0.4)",
                  transition: "all .3s cubic-bezier(.34,1.56,.64,1)",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.background = "var(--fern-deep)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(31,122,62,0.5)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "var(--fern)"; e.currentTarget.style.boxShadow = "0 4px 22px rgba(31,122,62,0.4)"; }}
                >Shop Collection →</button>
              </Link>
              <Link href="/about">
                <button style={{
                  background: "transparent", color: "var(--text-secondary)",
                  border: "1.5px solid var(--border-mid)",
                  borderRadius: "999px", padding: "14px 32px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: ".92rem", fontWeight: 500, cursor: "pointer",
                  transition: "all .22s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--fern-pale)"; e.currentTarget.style.borderColor = "var(--fern-light)"; e.currentTarget.style.color = "var(--fern-deep)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
                >Our Stories</button>
              </Link>
            </div>

            <div className="hc" style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}>
              {[{ icon: <BadgeCheck size={15} />, label: "Eco Certified" }, { icon: <HandHeart size={15} />, label: "Artisan Made" }, { icon: <RefreshCcw size={15} />, label: "Easy Returns" }, { icon: <Truck size={15} />, label: "Fast Shipping" }].map(item => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ color: "var(--fern)" }}>{item.icon}</div>
                  <span style={{ fontSize: ".74rem", fontWeight: 600, letterSpacing: ".02em", color: "var(--text-muted)", whiteSpace: "nowrap" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hv" style={{ position: "relative", height: "540px" }}>
            {/* Main hero image */}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-46%,-52%)", width: "300px", height: "410px", borderRadius: "150px 150px 40px 40px", overflow: "hidden", boxShadow: "0 24px 64px rgba(12,28,16,0.18), 0 6px 20px rgba(12,28,16,0.1)", border: "3px solid var(--fern-pale)" }}>
              <img src={HERO_IMG} alt="hero" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,28,16,0.18), transparent 60%)" }} />
            </div>
            <div style={{ position: "absolute", top: "4%", right: "4%", width: "158px", height: "178px", borderRadius: "80px 80px 20px 20px", overflow: "hidden", boxShadow: "0 8px 32px rgba(12,28,16,0.14)", border: "3px solid var(--fern-pale)", animation: "float 5s ease-in-out infinite" }}>
              <img src={HERO_IMG2} alt="h2" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", bottom: "7%", left: "5%", width: "128px", height: "128px", borderRadius: "20px", overflow: "hidden", boxShadow: "0 8px 24px rgba(12,28,16,0.12)", border: "3px solid var(--saffron-pale)", animation: "float2 4s ease-in-out infinite" }}>
              <img src={HERO_IMG3} alt="h3" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            {[
              { top: "12%", left: "0%", label: "4.9 Rated", d: "0s", bg: "var(--saffron-pale)", border: "rgba(230,144,10,0.3)", color: "var(--saffron)" },
              { bottom: "30%", right: "2%", icon: <Truck size={13} />, label: "Free Ship", d: ".6s", bg: "var(--fern-pale)", border: "rgba(31,122,62,0.3)", color: "var(--fern-deep)" },
              { bottom: "12%", right: "8%", icon: <Gift size={13} />, label: "Gift Wrap", d: "1.1s", bg: "var(--terra-pale)", border: "rgba(232,76,30,0.28)", color: "var(--terra-deep)" },
            ].map((chip, i) => (
              <div key={i} style={{
                position: "absolute",
                top: (chip as any).top, left: (chip as any).left,
                bottom: (chip as any).bottom, right: (chip as any).right,
                background: chip.bg,
                backdropFilter: "blur(8px)",
                border: `1.5px solid ${chip.border}`,
                borderRadius: "999px", padding: "10px 18px",
                display: "flex", alignItems: "center", gap: "8px",
                fontSize: ".74rem", fontWeight: 700, color: chip.color,
                whiteSpace: "nowrap",
                animation: `float2 ${3.5 + i * .6}s ease-in-out infinite`,
                animationDelay: chip.d,
                boxShadow: "var(--shadow-sm)",
              }}>
                {chip.icon} {chip.label}
              </div>
            ))}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "380px", height: "380px", borderRadius: "50%", border: "1.5px solid var(--border-light)", zIndex: -1 }} />
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "460px", height: "460px", borderRadius: "50%", border: "1px dashed var(--fern-pale)", zIndex: -1 }} />
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "7px", animation: "float2 2s ease-in-out infinite" }}>
          <span style={{ fontSize: ".62rem", letterSpacing: ".18em", color: "var(--text-light)", textTransform: "uppercase", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Scroll</span>
          <div style={{ width: "1px", height: "30px", background: "linear-gradient(to bottom, var(--fern-light), transparent)" }} />
        </div>
      </section>

      {/* ─────────────── STATS ─────────────── */}
      <section style={{ background: "var(--bg-dark)", padding: "56px 28px" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px", textAlign: "center" }} className="stat4">
          {[
            { value: "12K+", label: "Happy Customers", color: "var(--fern-light)", glow: "rgba(31,122,62,0.15)" },
            { value: "500+", label: "Artisan Products", color: "var(--terra-light)", glow: "rgba(232,76,30,0.12)" },
            { value: "48h",  label: "Average Delivery",  color: "var(--saffron-light)", glow: "rgba(230,144,10,0.12)" },
            { value: "4.9★", label: "Customer Rating",  color: "#ffffff", glow: "rgba(255,255,255,0.05)" },
          ].map(stat => (
            <div key={stat.label} style={{
              padding: "30px 20px",
              background: "rgba(255,255,255,0.04)",
              borderRadius: "var(--r-xl)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: `0 0 40px ${stat.glow}`,
              transition: "transform .3s ease, boxShadow .3s ease",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
            >
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2.2rem,3vw,2.8rem)", fontWeight: 400, color: stat.color, marginBottom: "7px" }}>{stat.value}</div>
              <div style={{ fontSize: ".7rem", color: "rgba(255,255,255,0.45)", letterSpacing: ".1em", fontWeight: 500, textTransform: "uppercase" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────── TRUSTED PARTNERS ─────────────── */}
      <section style={{ background: "var(--bg-primary)", padding: "56px 0", overflow: "hidden" }}>
        <div style={{ textAlign: "center", marginBottom: "28px", padding: "0 28px" }}>
          <div style={{ fontSize: ".68rem", color: "var(--fern)", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>Our Trusted Artisan Partners</div>
        </div>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "100px", background: "linear-gradient(to right, var(--bg-primary), transparent)", zIndex: 2, pointerEvents: "none" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "100px", background: "linear-gradient(to left, var(--bg-primary), transparent)", zIndex: 2, pointerEvents: "none" }} />
          <div style={{ display: "flex", animation: "marqL 28s linear infinite", width: "max-content", gap: "12px", padding: "0 6px" }}>
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 34px", whiteSpace: "nowrap", cursor: "pointer", transition: "all .22s ease", opacity: 0.5 }}
                onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = ".5"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "var(--r-sm)", border: "1.5px solid var(--border-light)", background: "var(--fern-pale)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Fraunces', serif", fontWeight: 400, fontSize: ".9rem", color: "var(--fern)" }}>{logo.sym}</div>
                <span style={{ fontFamily: "'Fraunces', serif", fontSize: "1rem", fontWeight: 400, letterSpacing: ".01em", color: "var(--text-muted)" }}>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── SHOP BY CATEGORY ─────────────── */}
      <section style={{ padding: "90px 28px", background: "var(--bg-secondary)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "52px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <div style={{ fontSize: ".68rem", color: "var(--fern)", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: "10px" }}>Browse By</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem,3.5vw,3.2rem)", fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.08 }}>
                Shop by <em style={{ fontStyle: "italic", color: "var(--terra)" }}>Category</em>
              </h2>
            </div>
            <Link href="/collections">
              <button style={{
                background: "transparent", color: "var(--fern)",
                border: "1.5px solid var(--fern-light)", borderRadius: "999px",
                padding: "11px 28px",
                fontSize: ".84rem", fontWeight: 600, cursor: "pointer",
                letterSpacing: ".02em", transition: "all .22s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--fern)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "var(--fern)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--fern)"; e.currentTarget.style.borderColor = "var(--fern-light)"; }}
              >All Categories →</button>
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: "28px", alignItems: "stretch" }} className="cgrid">
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {categoriesWithIcons.slice(0, 6).map((cat, i) => (
                <button key={cat.id} onClick={() => setActiveCat(i)} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "15px 18px", borderRadius: "var(--r-md)",
                  border: "1.5px solid",
                  borderColor: activeCat === i ? "var(--fern-light)" : "var(--border-light)",
                  background: activeCat === i ? "var(--fern-pale)" : "var(--bg-card)",
                  color: activeCat === i ? "var(--fern-deep)" : "var(--text-muted)",
                  cursor: "pointer", textAlign: "left",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: activeCat === i ? 700 : 400,
                  fontSize: ".9rem",
                  transition: "all .22s ease",
                  animation: `fadeUp .4s ${i * 70}ms ease forwards`, opacity: 0,
                  boxShadow: activeCat === i ? "var(--shadow-sm)" : "none",
                }}>
                  <span>{cat.name}</span>
                  <span style={{ fontSize: ".68rem", opacity: .55 }}>{cat.count || 0} items</span>
                </button>
              ))}
            </div>

            <div style={{ borderRadius: "var(--r-2xl)", overflow: "hidden", position: "relative", minHeight: "480px", boxShadow: "var(--shadow-lg)" }}>
              <img key={activeCat} src={categoriesWithIcons[activeCat]?.image || `https://placehold.co/800x600?text=${categoriesWithIcons[activeCat]?.name}`} alt={categoriesWithIcons[activeCat]?.name} style={{ width: "100%", height: "100%", objectFit: "cover", animation: "scaleIn .45s ease" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,28,16,0.88) 0%, rgba(12,28,16,0.2) 55%, transparent 100%)" }} />
              <div style={{ position: "absolute", bottom: "32px", left: "32px", right: "32px", color: "#ffffff" }}>
                <div style={{ fontSize: ".68rem", color: "var(--fern-light)", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", marginBottom: "8px" }}>Category</div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 400, marginBottom: "18px" }}>{categoriesWithIcons[activeCat]?.name}</h3>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                  <span style={{ background: "rgba(31,122,62,0.3)", backdropFilter: "blur(10px)", border: "1px solid rgba(31,122,62,0.5)", color: "#d0edda", borderRadius: "999px", padding: "7px 18px", fontSize: ".74rem", fontWeight: 600 }}>{categoriesWithIcons[activeCat]?.count || 0} Products</span>
                  <Link href={`/category/${categoriesWithIcons[activeCat]?.slug || categoriesWithIcons[activeCat]?.id}`}>
                    <button style={{ background: "var(--fern)", color: "#fff", border: "none", borderRadius: "999px", padding: "10px 24px", fontSize: ".82rem", fontWeight: 700, cursor: "pointer", letterSpacing: ".02em", transition: "all .22s ease" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "var(--fern-light)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "var(--fern)"; e.currentTarget.style.transform = "translateY(0)"; }}
                    >Shop Now →</button>
                  </Link>
                </div>
              </div>
              <div style={{ position: "absolute", top: "20px", right: "20px", background: "rgba(31,122,62,0.25)", backdropFilter: "blur(10px)", border: "1px solid rgba(31,122,62,0.4)", borderRadius: "999px", padding: "7px 16px", fontSize: ".68rem", fontWeight: 700, color: "var(--fern-pale)", letterSpacing: ".06em" }}>✦ {categoriesWithIcons[activeCat]?.name}</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "10px", marginTop: "22px" }} className="cthumb">
            {categoriesWithIcons.slice(0, 6).map((cat, i) => (
              <div key={cat.id} onClick={() => setActiveCat(i)} style={{
                borderRadius: "var(--r-md)", overflow: "hidden", position: "relative",
                height: "88px", cursor: "pointer",
                border: activeCat === i ? "2.5px solid var(--fern)" : "2px solid var(--border-light)",
                transform: activeCat === i ? "scale(1.05)" : "scale(1)",
                transition: "all .3s cubic-bezier(.34,1.56,.64,1)",
                animation: `fadeUp .5s ${i * 60}ms ease forwards`, opacity: 0,
                boxShadow: activeCat === i ? "0 8px 24px rgba(31,122,62,0.25)" : "none",
              }}>
                <img src={cat.image || `https://placehold.co/200x100?text=${cat.name}`} alt={cat.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,28,16,0.7), transparent)" }} />
                <div style={{ position: "absolute", bottom: "7px", left: "8px", color: "#fff", fontSize: ".62rem", fontWeight: 700, letterSpacing: ".04em" }}>{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── CURATED COLLECTION (IMAGE LOOP) ─────────────── */}
      <section style={{ padding: "80px 0", background: "var(--bg-primary)", overflow: "hidden" }}>
        <div style={{ textAlign: "center", marginBottom: "40px", padding: "0 28px" }}>
          <div style={{ fontSize: ".68rem", color: "var(--fern)", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: "8px" }}>Curated Collection</div>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(1.7rem,3vw,2.6rem)", fontWeight: 400, color: "var(--text-primary)" }}>Every Piece, A Story</h2>
        </div>
        <div style={{ overflow: "hidden", marginBottom: "12px" }}>
          <div style={{ display: "flex", animation: "marqL 32s linear infinite", width: "max-content", gap: "14px" }}>
            {[...LOOP_IMGS, ...LOOP_IMGS].map((img, i) => (
              <div key={i} style={{ width: "260px", height: "196px", flexShrink: 0, borderRadius: "var(--r-lg)", overflow: "hidden", cursor: "pointer", transition: "transform .3s ease, boxShadow .3s ease", border: "1.5px solid var(--border-light)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
        <div style={{ overflow: "hidden" }}>
          <div style={{ display: "flex", animation: "marqR 38s linear infinite", width: "max-content", gap: "14px" }}>
            {[...[...LOOP_IMGS].reverse(), ...[...LOOP_IMGS].reverse()].map((img, i) => (
              <div key={i} style={{ width: "196px", height: "146px", flexShrink: 0, borderRadius: "var(--r-md)", overflow: "hidden", cursor: "pointer", transition: "transform .3s ease, boxShadow .3s ease", border: "1.5px solid var(--border-light)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── GOLDEN HOUR EDIT ─────────────── */}
      <section style={{ padding: "60px 28px", background: "var(--bg-dark)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div style={{
            borderRadius: "var(--r-2xl)", overflow: "hidden",
            background: "linear-gradient(135deg, #152b1a 0%, #0d1f12 100%)",
            position: "relative", padding: "52px 80px",
            display: "grid", gridTemplateColumns: "1.2fr .9fr",
            gap: "34px", alignItems: "center", minHeight: "380px",
            cursor: "pointer",
            border: "1px solid rgba(31,122,62,0.25)",
            transition: "all .4s cubic-bezier(.34,1.56,.64,1)",
            animation: "fadeUp .6s 450ms ease forwards", opacity: 0,
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-xl)"; (e.currentTarget as HTMLElement).style.border = "1px solid rgba(31,122,62,0.5)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.border = "1px solid rgba(31,122,62,0.25)"; }}
          >
            <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "320px", height: "320px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230,144,10,0.12), transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: "260px", height: "260px", borderRadius: "50%", background: "radial-gradient(circle, rgba(232,76,30,0.1), transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(31,122,62,0.12) 1px, transparent 1px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />

            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", zIndex: 2 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", width: "fit-content",
                padding: "7px 14px", borderRadius: "999px",
                background: "var(--saffron-pale)",
                border: "1.5px solid rgba(230,144,10,0.35)",
                color: "var(--saffron)", fontSize: ".62rem",
                letterSpacing: ".14em", textTransform: "uppercase",
                fontWeight: 700, marginBottom: "20px",
              }}>Limited Time</div>

              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem,4vw,3.2rem)", color: "#ffffff", lineHeight: 1.06, margin: 0, marginBottom: "14px", maxWidth: "480px" }}>
                Golden<br /><em style={{ fontStyle: "italic", color: "var(--saffron-light)" }}>Hour Edit</em>
              </h2>

              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: ".92rem", lineHeight: 1.8, maxWidth: "420px", marginBottom: "28px" }}>
                Our most coveted pieces in warm ochres and terracotta hues. Perfect for gifting or treating yourself.
              </p>

              <div style={{ display: "flex", gap: "12px", marginBottom: "26px" }}>
                {[{ num: "08", label: "Days" }, { num: "42", label: "Hours" }, { num: "15", label: "Min" }].map((item, i) => (
                  <div key={i} style={{
                    width: "72px", height: "72px", borderRadius: "var(--r-md)",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  }}>
                    <div style={{ color: "var(--saffron-light)", fontWeight: 400, fontSize: "1.3rem", fontFamily: "'Fraunces', serif" }}>{item.num}</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: ".6rem", textTransform: "uppercase", letterSpacing: ".08em" }}>{item.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ width: "100%", maxWidth: "340px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", color: "rgba(255,255,255,0.4)", fontSize: ".67rem", letterSpacing: ".08em", textTransform: "uppercase" }}>
                  <span>Stock Remaining</span><span>24%</span>
                </div>
                <div style={{ width: "100%", height: "5px", borderRadius: "999px", background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                  <div style={{ width: "24%", height: "100%", background: "linear-gradient(90deg, var(--saffron), var(--terra))", borderRadius: "999px" }} />
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "20px", justifyContent: "center", zIndex: 2, flexWrap: "wrap" }}>
              {[{ img: PRODUCT_IMGS[6], price: "PKR 4,500" }, { img: PRODUCT_IMGS[1], price: "PKR 2,800" }].map((item, i) => (
                <div key={i} style={{
                  width: "210px", background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--r-xl)", padding: "14px",
                  boxShadow: "var(--shadow-sm)",
                  transition: "all .3s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.background = "rgba(255,255,255,0.09)"; e.currentTarget.style.border = "1px solid rgba(31,122,62,0.5)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)"; }}
                >
                  <div style={{ borderRadius: "var(--r-lg)", overflow: "hidden", height: "200px", marginBottom: "14px", background: "rgba(255,255,255,0.05)" }}>
                    <img src={item.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .3s ease" }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "scale(1.05)"}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "scale(1)"}
                    />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ color: "var(--saffron-light)", fontWeight: 400, fontSize: "1.15rem", fontFamily: "'Fraunces', serif" }}>{item.price}</div>
                    <Link href="/products">
                      <div style={{ color: "var(--fern-light)", fontSize: ".72rem", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", cursor: "pointer" }}>Shop →</div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── FEATURED PRODUCTS (BENTO) ─────────────── */}
      <section style={{ padding: "90px 28px", background: "var(--bg-primary)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "48px 0", position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", marginBottom: "52px", gap: "26px" }}>
            <div>
              <div style={{ fontSize: ".68rem", color: "var(--fern)", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: "8px" }}>Handpicked For You</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem,3.5vw,3.2rem)", fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.08 }}>
                Featured <em style={{ fontStyle: "italic", color: "var(--terra)" }}>Products</em>
              </h2>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              {tabs.map(t => (
                <button key={t} className={`tab-btn${activeTab === t ? " on" : ""}`} onClick={() => setActiveTab(t)}>{t}</button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr 1fr", gridTemplateRows: "auto auto auto", gap: "20px" }} className="bento">
            {/* BIG FEATURE CARD - Show first featured product */}
            {featuredProducts.length > 0 && (
              <div style={{
                gridColumn: "1", gridRow: "1/span 2",
                borderRadius: "var(--r-2xl)", overflow: "hidden",
                background: "var(--bg-card)",
                border: "1.5px solid var(--border-light)",
                boxShadow: "var(--shadow-md)",
                cursor: "pointer", display: "flex", flexDirection: "column",
                transition: "all .4s cubic-bezier(.34,1.56,.64,1)",
                animation: "fadeUp .6s ease forwards", opacity: 0,
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-xl)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLElement).style.border = "1.5px solid var(--fern-light)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.border = "1.5px solid var(--border-light)"; }}
              >
                <div style={{ flex: 1, minHeight: "320px", overflow: "hidden", position: "relative" }}>
                  <img src={featuredProducts[0].primary_image || `https://placehold.co/800x600?text=${featuredProducts[0].name}`} alt={featuredProducts[0].name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .6s ease" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "scale(1.07)"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "scale(1)"}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,28,16,0.65), transparent 50%)" }} />
                  <div style={{ position: "absolute", top: "16px", left: "16px", background: "var(--fern)", color: "#fff", fontSize: ".58rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", padding: "5px 14px", borderRadius: "999px" }}>Bestseller</div>
                </div>
                <div style={{ padding: "24px 26px 28px" }}>
                  <div style={{ fontSize: ".62rem", color: "var(--fern)", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", marginBottom: "5px" }}>{featuredProducts[0].category_name || "Home"}</div>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1.35rem", fontWeight: 400, color: "var(--text-primary)", marginBottom: "8px", lineHeight: 1.2 }}>{featuredProducts[0].name}</div>
                  <p style={{ fontSize: ".82rem", color: "var(--text-muted)", lineHeight: 1.65, marginBottom: "16px" }}>{featuredProducts[0].description?.substring(0, 100) || "Artisanally crafted from premium materials. Brings warmth and texture to any space."}...</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "18px" }}><Stars n={featuredProducts[0].rating || 4.5} /><span style={{ fontSize: ".67rem", color: "var(--text-muted)" }}>({featuredProducts[0].review_count || 12})</span></div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "'Fraunces', serif", fontSize: "1.6rem", fontWeight: 400, color: "var(--terra)" }}>PKR {formatPrice(featuredProducts[0].price)}</span>
                    <button style={{ background: "var(--fern-pale)", color: "var(--fern-deep)", border: "1.5px solid var(--fern-light)", borderRadius: "var(--r-md)", padding: "12px 22px", fontSize: ".8rem", fontWeight: 700, cursor: "pointer", transition: "all .22s ease" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "var(--fern)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "var(--fern)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "var(--fern-pale)"; e.currentTarget.style.color = "var(--fern-deep)"; e.currentTarget.style.borderColor = "var(--fern-light)"; }}
                    >Add to Cart →</button>
                  </div>
                </div>
              </div>
            )}

            {/* Product Cards */}
            {filteredProducts.slice(0, 4).map((p, i) => (
              <div key={p.id} style={{ animation: `fadeUp .5s ${i * 90}ms ease forwards`, opacity: 0 }}>
                <ProductCard product={p} delay={i * 90} />
              </div>
            ))}

            {/* View All */}
            <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "center", alignItems: "center", marginTop: "12px", width: "100%" }}>
              <Link href="/products">
                <button style={{
                  background: "transparent", color: "var(--fern)",
                  border: "1.5px solid var(--fern-light)", borderRadius: "999px",
                  padding: "15px 50px",
                  fontSize: ".92rem", fontWeight: 600, cursor: "pointer",
                  letterSpacing: ".02em", transition: "all .3s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--fern)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "var(--fern)"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(31,122,62,0.35)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--fern)"; e.currentTarget.style.borderColor = "var(--fern-light)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >View All Products →</button>
              </Link>
            </div>

            {/* Flash Sale Banner */}
            <div style={{
              gridColumn: "1 / -1", borderRadius: "var(--r-xl)", overflow: "hidden",
              background: "linear-gradient(135deg, var(--terra-pale) 0%, #fff6f3 100%)",
              border: "1.5px solid rgba(232,76,30,0.2)",
              display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
              textAlign: "center", cursor: "pointer",
              transition: "all .4s cubic-bezier(.34,1.56,.64,1)",
              animation: "fadeUp .6s 450ms ease forwards", opacity: 0,
              minHeight: "170px", position: "relative", padding: "40px 38px", gap: "20px", marginTop: "4px",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-lg)"; (e.currentTarget as HTMLElement).style.border = "1.5px solid rgba(232,76,30,0.45)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.border = "1.5px solid rgba(232,76,30,0.2)"; }}
            >
              <div style={{ position: "absolute", right: "-40px", top: "-40px", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle,rgba(232,76,30,0.1),transparent 70%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", left: "-30px", bottom: "-30px", width: "160px", height: "160px", borderRadius: "50%", background: "radial-gradient(circle,rgba(230,144,10,0.08),transparent 70%)", pointerEvents: "none" }} />
              <div>
                <div style={{ fontSize: ".64rem", color: "var(--terra)", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: "7px" }}>Flash Deal — 24hrs Left</div>
                <div style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(1.4rem,2.5vw,2.1rem)", fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.3 }}>
                  Summer Sale — Up to <em style={{ color: "var(--terra)", fontStyle: "italic" }}>40% Off</em>
                </div>
              </div>
              <Link href="/products?filter=sale">
                <button style={{ background: "var(--terra)", color: "#fff", border: "none", borderRadius: "999px", padding: "13px 34px", fontSize: ".85rem", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", transition: "all .22s ease", boxShadow: "0 4px 18px rgba(232,76,30,0.35)" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--terra-deep)"; e.currentTarget.style.transform = "scale(1.04)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "var(--terra)"; e.currentTarget.style.transform = "scale(1)"; }}
                >Shop Sale →</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── TESTIMONIALS ─────────────── */}
      <section style={{ padding: "90px 28px", background: "var(--bg-secondary)" }}>
        <div style={{ maxWidth: "1250px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ marginBottom: "60px" }}>
            <div style={{ fontSize: ".68rem", color: "var(--fern)", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: "12px" }}>Happy Customers</div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem,3vw,3.2rem)", fontWeight: 400, color: "var(--text-primary)" }}>Loved by Thousands</h2>
          </div>
          <div style={{ position: "relative", height: "300px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            {/* Left card - using mock testimonials since API doesn't have this */}
            <div key={`left-${testi}`} style={{ position: "absolute", left: "3%", width: "470px", height: "215px", background: "var(--bg-card)", border: "1.5px solid var(--border-light)", borderRadius: "var(--r-xl)", padding: "26px 28px", transform: "scale(.92)", opacity: 0.4, zIndex: 2, overflow: "hidden", transition: "all .85s cubic-bezier(.22,1,.36,1)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
                <img src={TESTIMONIALS[(testi - 1 + TESTIMONIALS.length) % TESTIMONIALS.length].img} alt="" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--border-light)" }} />
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{TESTIMONIALS[(testi - 1 + TESTIMONIALS.length) % TESTIMONIALS.length].name}</div>
                  <div style={{ fontSize: ".72rem", color: "var(--text-muted)" }}>{TESTIMONIALS[(testi - 1 + TESTIMONIALS.length) % TESTIMONIALS.length].loc}</div>
                </div>
              </div>
              <p style={{ fontSize: ".9rem", lineHeight: 1.7, color: "var(--text-muted)", textAlign: "left" }}>"{TESTIMONIALS[(testi - 1 + TESTIMONIALS.length) % TESTIMONIALS.length].text}"</p>
            </div>

            {/* Center card */}
            <div key={testi} style={{ position: "relative", width: "590px", minHeight: "240px", background: "var(--bg-card)", borderRadius: "var(--r-2xl)", padding: "34px 42px", zIndex: 5, overflow: "hidden", border: "1.5px solid var(--border-mid)", boxShadow: "var(--shadow-xl)", transition: "all .9s cubic-bezier(.22,1,.36,1)", animation: "fadeUp .7s cubic-bezier(.22,1,.36,1)" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(31,122,62,0.03), transparent 60%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", top: "20px", right: "24px", fontSize: "3rem", color: "rgba(31,122,62,0.18)", fontFamily: "'Fraunces', serif", lineHeight: 1, fontStyle: "italic" }}>"</div>
              <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "20px", textAlign: "left" }}>
                <img src={TESTIMONIALS[testi].img} alt={TESTIMONIALS[testi].name} style={{ width: "68px", height: "68px", borderRadius: "50%", objectFit: "cover", border: "2.5px solid var(--fern-light)", boxShadow: "0 4px 14px rgba(31,122,62,0.2)" }} />
                <div>
                  <div style={{ fontSize: "1.02rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "3px" }}>{TESTIMONIALS[testi].name}</div>
                  <div style={{ fontSize: ".72rem", color: "var(--text-muted)", marginBottom: "7px" }}>{TESTIMONIALS[testi].loc}</div>
                  <Stars n={TESTIMONIALS[testi].r} />
                </div>
              </div>
              <p style={{ fontFamily: "'Fraunces', serif", fontSize: "1.12rem", fontStyle: "italic", color: "var(--text-secondary)", lineHeight: 1.82, textAlign: "left" }}>"{TESTIMONIALS[testi].text}"</p>
            </div>

            {/* Right card */}
            <div key={`right-${testi}`} style={{ position: "absolute", right: "3%", width: "470px", height: "215px", background: "var(--bg-card)", border: "1.5px solid var(--border-light)", borderRadius: "var(--r-xl)", padding: "26px 28px", transform: "scale(.92)", opacity: 0.4, zIndex: 2, overflow: "hidden", transition: "all .85s cubic-bezier(.22,1,.36,1)", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
                <img src={TESTIMONIALS[(testi + 1) % TESTIMONIALS.length].img} alt="" style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--border-light)" }} />
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{TESTIMONIALS[(testi + 1) % TESTIMONIALS.length].name}</div>
                  <div style={{ fontSize: ".72rem", color: "var(--text-muted)" }}>{TESTIMONIALS[(testi + 1) % TESTIMONIALS.length].loc}</div>
                </div>
              </div>
              <p style={{ fontSize: ".9rem", lineHeight: 1.7, color: "var(--text-muted)", textAlign: "left" }}>"{TESTIMONIALS[(testi + 1) % TESTIMONIALS.length].text}"</p>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "34px" }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setTesti(i)} style={{ width: i === testi ? "36px" : "9px", height: "9px", borderRadius: "999px", border: "none", background: i === testi ? "var(--fern)" : "var(--border-mid)", cursor: "pointer", transition: "all .4s cubic-bezier(.22,1,.36,1)" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── NEWSLETTER ─────────────── */}
      <section style={{ padding: "100px 28px", background: "var(--fern)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "700px", height: "700px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "500px", height: "500px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-120px", right: "-120px", width: "440px", height: "440px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-100px", left: "-100px", width: "360px", height: "360px", borderRadius: "50%", background: "radial-gradient(circle, rgba(232,76,30,0.15), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "24px 24px", pointerEvents: "none" }} />

        <div style={{ width: "100%", maxWidth: "900px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "8px 20px", borderRadius: "999px", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", fontSize: ".68rem", letterSpacing: ".16em", textTransform: "uppercase", fontWeight: 700, color: "#d0edda", marginBottom: "28px" }}>
            Join The Inner Circle
          </div>

          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem,4vw,3.6rem)", lineHeight: 1.08, color: "#ffffff", marginBottom: "16px" }}>
            Thoughtful updates, curated{" "}
            <em style={{ fontStyle: "italic", color: "var(--saffron-light)" }}>beautifully</em>.
          </h2>

          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, maxWidth: "580px", margin: "0 auto 44px" }}>
            Be the first to access new collections, private sales, and elevated lifestyle inspiration crafted with intention.
          </p>

          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", flexWrap: "wrap", maxWidth: "560px", margin: "0 auto" }}>
            <div style={{ flex: 1, minWidth: "260px", background: "rgba(255,255,255,0.12)", borderRadius: "999px", border: "1.5px solid rgba(255,255,255,0.2)", padding: "4px", transition: "all .22s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.border = "1.5px solid rgba(255,255,255,0.5)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.18)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.border = "1.5px solid rgba(255,255,255,0.2)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"; }}
            >
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="newsletter-input"
                style={{ 
                  width: "100%", 
                  border: "none", 
                  outline: "none", 
                  background: "transparent", 
                  padding: "15px 20px", 
                  fontSize: ".9rem", 
                  color: "#ffffff",
                }} 
              />
            </div>

            <button style={{ height: "56px", padding: "0 36px", borderRadius: "999px", border: "none", background: "#ffffff", color: "var(--fern-deep)", fontSize: ".88rem", fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", cursor: "pointer", transition: "all .3s cubic-bezier(.34,1.56,.64,1)", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.background = "var(--fern-pale)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.28)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.background = "#ffffff"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)"; }}
            >Subscribe</button>
          </div>

          <p style={{ marginTop: "20px", fontSize: ".7rem", color: "rgba(255,255,255,0.4)", letterSpacing: ".04em" }}>No spam. Only carefully curated inspiration.</p>
        </div>
      </section>

      <Footer />
    </>
  );
}