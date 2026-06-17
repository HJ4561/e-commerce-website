// components/Footer.tsx – Botanica Vivid Theme
"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      background: "var(--bg-dark)",
      padding: "80px 36px 40px",
      position: "relative",
      overflow: "hidden",
      borderTop: "1px solid rgba(31,122,62,0.2)",
    }}>
      {/* Subtle top texture line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: "linear-gradient(90deg, transparent, var(--fern-light) 30%, var(--terra-light) 70%, transparent)",
      }} />

      {/* Decorative grain */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.018,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1320px", margin: "0 auto", position: "relative" }}>
        {/* Top section */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "56px", marginBottom: "64px" }}>
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "11px", marginBottom: "22px" }}>
              <div style={{
                width: "42px", height: "42px", borderRadius: "12px",
                background: "linear-gradient(145deg, var(--fern) 0%, var(--terra) 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 14px rgba(31,122,62,0.25)",
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2C6 2 3 6 3 10s3 8 7 8c2.5 0 5.5-2 7-5-1 .5-2.5.8-4 .5C10.5 13 8 10.5 7.5 8 7 5.5 8 3.5 10 2z" fill="white" fillOpacity="0.9"/>
                  <path d="M10 2c2 1 3.5 4 3 7" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6"/>
                </svg>
              </div>
              <span style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "1.6rem", fontWeight: 400,
                color: "var(--cream)", letterSpacing: "-0.01em",
              }}>Botanica</span>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: ".88rem", lineHeight: 1.82, maxWidth: "260px", marginBottom: "28px" }}>
              Thoughtfully curated artisan goods from independent makers around the world, crafted with care and conscious living.
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: "9px" }}>
              {[
                { icon: "𝕏", label: "Twitter" },
                { icon: "IG", label: "Instagram" },
                { icon: "YT", label: "YouTube" },
                { icon: "FB", label: "Facebook" },
              ].map(s => (
                <button key={s.label} title={s.label} style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  border: "1.5px solid rgba(31,122,62,0.3)",
                  background: "rgba(31,122,62,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: ".75rem", fontWeight: 600, color: "var(--fern-pale)", cursor: "pointer",
                  transition: "all .22s ease",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--fern)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--fern-light)"; (e.currentTarget as HTMLElement).style.color = "#fff"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(31,122,62,0.1)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(31,122,62,0.3)"; (e.currentTarget as HTMLElement).style.color = "var(--fern-pale)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >{s.icon}</button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {[
            {
              title: "Shop",
              links: [
                { label: "All Products", href: "/products" },
                { label: "New Arrivals", href: "/products?filter=new" },
                { label: "Best Sellers", href: "/products?filter=bestseller" },
                { label: "Sale", href: "/products?filter=sale" },
              ],
            },
            {
              title: "Company",
              links: [
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Journal", href: "/journal" },
              ],
            },
            {
              title: "Support",
              links: [
                { label: "FAQ", href: "/faq" },
                { label: "Returns", href: "/returns" },
                { label: "Shipping", href: "/shipping" },
                { label: "Privacy Policy", href: "/privacy" },
              ],
            },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600, fontSize: ".72rem",
                textTransform: "uppercase", letterSpacing: ".14em",
                color: "var(--fern-pale)", marginBottom: "22px",
                opacity: 0.9,
              }}>{col.title}</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "13px" }}>
                {col.links.map(l => (
                  <Link key={l.label} href={l.href} style={{
                    color: "var(--text-muted)", textDecoration: "none", fontSize: ".88rem",
                    transition: "color .2s ease",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 400,
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "var(--fern-light)"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"}
                  >{l.label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter mini strip */}
        <div style={{
          borderTop: "1px solid rgba(31,122,62,0.2)",
          borderBottom: "1px solid rgba(31,122,62,0.2)",
          padding: "28px 0",
          marginBottom: "32px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: "20px",
        }}>
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1.05rem", color: "var(--fern-pale)", marginBottom: "4px" }}>
              Stay in the loop
            </div>
            <div style={{ fontSize: ".8rem", color: "var(--text-muted)" }}>Weekly artisan picks, no noise.</div>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="email"
              placeholder="Your email"
              style={{
                padding: "10px 18px", borderRadius: "999px",
                border: "1.5px solid rgba(31,122,62,0.3)",
                background: "rgba(31,122,62,0.08)",
                color: "var(--cream)", fontSize: ".85rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                outline: "none", width: "220px",
                transition: "all .22s ease",
              }}
              onFocus={e => { e.target.style.borderColor = "var(--fern)"; e.target.style.background = "rgba(31,122,62,0.15)"; e.target.style.boxShadow = "0 0 0 3px rgba(31,122,62,0.1)"; }}
              onBlur={e => { e.target.style.borderColor = "rgba(31,122,62,0.3)"; e.target.style.background = "rgba(31,122,62,0.08)"; e.target.style.boxShadow = "none"; }}
            />
            <button style={{
              padding: "10px 24px", borderRadius: "999px",
              border: "none", background: "var(--fern)",
              color: "#fff", fontSize: ".85rem", fontWeight: 600,
              cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
              letterSpacing: ".02em",
              transition: "all .22s ease",
              boxShadow: "0 2px 12px rgba(31,122,62,0.3)",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--fern-light)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(31,122,62,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--fern)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(31,122,62,0.3)"; }}
            >Subscribe</button>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: "flex",
          justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: "12px",
        }}>
          <span style={{ color: "var(--text-muted)", fontSize: ".78rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            © 2025 Botanica. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <span style={{ fontSize: ".72rem", color: "var(--text-muted)" }}>Crafted with</span>
            <span style={{ color: "var(--terra)", fontSize: ".85rem" }}>♥</span>
            <span style={{ fontSize: ".72rem", color: "var(--text-muted)" }}>for makers everywhere</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes popIn {
          from { transform: scale(0.5); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        @media (max-width: 900px) {
          footer div:first-of-type {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  );
}