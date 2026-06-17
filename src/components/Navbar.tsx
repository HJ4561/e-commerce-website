// components/Navbar.tsx – Botanica Vivid Theme
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    const updateCartCount = () => {
      const cart = localStorage.getItem("verdana-cart");
      if (cart) {
        const items = JSON.parse(cart);
        setCartCount(items.reduce((acc: number, item: any) => acc + item.quantity, 0));
      } else {
        setCartCount(0);
      }
    };
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cart-updated", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cart-updated", updateCartCount);
    };
  }, [mounted]);

  useEffect(() => { setMobileMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) searchInputRef.current.focus();
    if (!searchOpen) setSearchQuery("");
  }, [searchOpen]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      router.push(`/products?search=${encodeURIComponent(query)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  const navLinks = [
    { name: "Shop", href: "/products" },
    { name: "Collections", href: "/collections" },
    { name: "About", href: "/about" },
    { name: "Journal", href: "/journal" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => pathname === href;

  if (!mounted) {
    return (
      <nav suppressHydrationWarning style={{
        position: "sticky", top: 0, zIndex: 1000,
        background: "rgba(242,247,241,0.97)",
        backdropFilter: "blur(20px)",
        borderBottom: "1.5px solid var(--border-light)",
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "18px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, var(--fern), var(--terra))" }} />
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: "1.55rem", color: "var(--text-primary)", letterSpacing: "-0.01em" }}>Botanica</span>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--fern-pale)" }} />
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "var(--fern)" }} />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav suppressHydrationWarning style={{
      position: "sticky", top: 0, zIndex: 1000,
      background: scrolled ? "rgba(242,247,241,0.98)" : "rgba(242,247,241,0.94)",
      backdropFilter: "blur(24px)",
      boxShadow: scrolled ? "0 2px 8px rgba(12,28,16,0.08), 0 1px 0 var(--border-light)" : "none",
      borderBottom: scrolled ? "none" : "1.5px solid var(--border-light)",
      transition: "all 0.35s ease",
    }}>
      <div style={{
        maxWidth: "1400px", margin: "0 auto",
        padding: scrolled ? "13px 36px" : "18px 36px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "padding 0.3s ease",
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "11px", textDecoration: "none", zIndex: 1001 }}>
          <div style={{
            width: "42px", height: "42px", borderRadius: "12px",
            background: "linear-gradient(145deg, var(--fern) 0%, var(--terra) 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 3px 12px rgba(31,122,62,0.25)",
            transition: "transform 0.25s cubic-bezier(.34,1.56,.64,1), boxShadow 0.25s ease",
            flexShrink: 0,
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "rotate(-6deg) scale(1.07)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 5px 18px rgba(31,122,62,0.35)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "rotate(0) scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 3px 12px rgba(31,122,62,0.25)"; }}
          >
            {/* Leaf mark */}
            <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
              <path d="M10 2C6 2 3 6 3 10s3 8 7 8c2.5 0 5.5-2 7-5-1 .5-2.5.8-4 .5C10.5 13 8 10.5 7.5 8 7 5.5 8 3.5 10 2z" fill="white" fillOpacity="0.9"/>
              <path d="M10 2c2 1 3.5 4 3 7" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6"/>
            </svg>
          </div>
          <span style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "1.65rem", fontWeight: 400,
            color: "var(--text-primary)", letterSpacing: "-0.01em",
            lineHeight: 1,
          }}>Botanica</span>
        </Link>

        {/* Desktop Nav */}
        <div suppressHydrationWarning className="navlinks" style={{ display: "flex", gap: "38px", alignItems: "center" }}>
          {navLinks.map(link => (
            <Link key={link.name} href={link.href} style={{
              position: "relative",
              color: isActive(link.href) ? "var(--text-primary)" : "var(--text-muted)",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: isActive(link.href) ? 600 : 500,
              letterSpacing: "0.02em",
              transition: "color 0.2s ease",
              padding: "5px 0",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
              onMouseEnter={e => { if (!isActive(link.href)) (e.currentTarget as HTMLElement).style.color = "var(--fern)"; }}
              onMouseLeave={e => { if (!isActive(link.href)) (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              {link.name}
              <span style={{
                position: "absolute", bottom: "-2px", left: 0,
                width: isActive(link.href) ? "100%" : "0%",
                height: "2px",
                background: "linear-gradient(90deg, var(--fern), var(--terra))",
                borderRadius: "2px",
                transition: "width 0.3s ease",
              }} />
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" style={{
            width: "42px", height: "42px", borderRadius: "12px",
            border: "1.5px solid var(--border-light)",
            background: searchOpen ? "var(--fern-pale)" : "transparent",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s ease",
            color: "var(--text-muted)",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--fern-pale)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--fern-light)"; (e.currentTarget as HTMLElement).style.color = "var(--fern)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = searchOpen ? "var(--fern-pale)" : "transparent"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
          >
            <Search size={17} strokeWidth={1.8} />
          </button>

          <Link href="/account" aria-label="Account">
            <button style={{
              width: "42px", height: "42px", borderRadius: "12px",
              border: "1.5px solid var(--border-light)",
              background: "transparent",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s ease",
              color: "var(--text-muted)",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--fern-pale)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--fern-light)"; (e.currentTarget as HTMLElement).style.color = "var(--fern)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              <User size={17} strokeWidth={1.8} />
            </button>
          </Link>

          <Link href="/cart" style={{ position: "relative" }} aria-label="Cart">
            <button style={{
              width: "46px", height: "46px", borderRadius: "14px",
              border: "none",
              background: "var(--fern)",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
              color: "#fff",
              boxShadow: "0 2px 12px rgba(31,122,62,0.3)",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.06)"; (e.currentTarget as HTMLElement).style.background = "var(--fern-light)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(31,122,62,0.45)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.background = "var(--fern)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(31,122,62,0.3)"; }}
            >
              <ShoppingBag size={18} strokeWidth={1.8} />
            </button>
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: "-4px", right: "-4px",
                background: "var(--terra)", color: "#fff",
                width: "20px", height: "20px", borderRadius: "50%",
                fontSize: "0.62rem", fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 1px 6px rgba(232,76,30,0.4)",
                animation: "popIn 0.35s cubic-bezier(.34,1.56,.64,1)",
              }}>
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} suppressHydrationWarning
            className="mobile-toggle" aria-label="Menu" style={{
              display: "none", width: "42px", height: "42px", borderRadius: "12px",
              border: "1.5px solid var(--border-light)", background: "transparent",
              cursor: "pointer", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s ease", color: "var(--text-muted)",
            }}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} style={{
        maxHeight: searchOpen ? "76px" : "0",
        overflow: "hidden",
        transition: "max-height 0.38s cubic-bezier(0.2, 0.9, 0.4, 1.1)",
        background: "var(--bg-primary)",
        borderTop: searchOpen ? "1.5px solid var(--border-light)" : "none",
      }}>
        <div style={{ maxWidth: "560px", margin: "0 auto", padding: "12px 36px" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: "12px",
            background: "var(--bg-card)", borderRadius: "999px",
            padding: "5px 18px",
            border: "1.5px solid var(--border-light)",
            boxShadow: "var(--shadow-sm)",
            transition: "all 0.2s ease",
          }}
            onFocusCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--fern)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(31,122,62,0.12)"; }}
            onBlurCapture={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-light)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)"; }}
          >
            <Search size={16} color="var(--text-muted)" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search products, collections..."
              style={{
                flex: 1, padding: "10px 0", border: "none", outline: "none",
                fontSize: "0.88rem", background: "transparent",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                color: "var(--text-primary)",
              }}
            />
            <button type="button" onClick={() => setSearchOpen(false)} style={{
              background: "transparent", border: "none", cursor: "pointer",
              color: "var(--text-muted)", display: "flex", alignItems: "center", padding: "3px",
              transition: "color 0.2s ease",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--fern)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            ><X size={14} /></button>
          </div>
        </div>
      </form>

      {/* Mobile Menu Overlay */}
      <div style={{
        position: "fixed", inset: 0,
        background: "rgba(12,28,16,0.5)", backdropFilter: "blur(6px)",
        zIndex: 999,
        opacity: mobileMenuOpen ? 1 : 0,
        pointerEvents: mobileMenuOpen ? "all" : "none",
        transition: "opacity 0.3s ease",
      }} onClick={() => setMobileMenuOpen(false)} />
      <div style={{
        position: "fixed", top: 0, left: 0, width: "290px", height: "100vh",
        background: "var(--bg-primary)", zIndex: 1000,
        transform: mobileMenuOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.32s cubic-bezier(0.2, 0.9, 0.4, 1)",
        boxShadow: "4px 0 40px rgba(12,28,16,0.12)",
        borderRight: "1.5px solid var(--border-light)",
        padding: "80px 24px 32px",
        overflowY: "auto",
      }}>
        {/* Mobile logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "36px", paddingBottom: "24px", borderBottom: "1.5px solid var(--border-light)" }}>
          <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "linear-gradient(145deg, var(--fern), var(--terra))" }} />
          <span style={{ fontFamily: "'Fraunces', serif", fontSize: "1.35rem", color: "var(--text-primary)" }}>Botanica</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {navLinks.map(link => (
            <Link key={link.name} href={link.href} style={{
              fontSize: "1rem", fontWeight: isActive(link.href) ? 600 : 500,
              color: isActive(link.href) ? "var(--fern)" : "var(--text-muted)",
              textDecoration: "none", padding: "13px 14px", borderRadius: "12px",
              background: isActive(link.href) ? "var(--fern-pale)" : "transparent",
              border: "1.5px solid",
              borderColor: isActive(link.href) ? "var(--fern-light)" : "transparent",
              transition: "all 0.2s",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }} onClick={() => setMobileMenuOpen(false)}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes popIn {
          from { transform: scale(0.5); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        @media (max-width: 900px) {
          .navlinks { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}