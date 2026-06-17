// app/about/page.tsx
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BadgeCheck, HandHeart, Leaf, Truck, Award, Users, Globe, Heart, ArrowRight, Quote } from "lucide-react";

// ─── ANIMATED COUNTER ─────────────────────────────────────────────────────────
function Counter({ target, suffix = "", duration = 1800 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setCount(Math.floor(ease * target));
          if (p < 1) requestAnimationFrame(step);
          else setCount(target);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return <div ref={ref} style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(2.4rem,4vw,3.2rem)", fontWeight: 700, color: "var(--charcoal)", lineHeight: 1 }}>{count.toLocaleString()}{suffix}</div>;
}

// ─── VALUE CARD ──────────────────────────────────────────────────────────────
function ValueCard({ icon: Icon, title, desc, delay }: { icon: any; title: string; desc: string; delay: number }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? "#fff" : "transparent",
        border: `2px solid ${hov ? "var(--cream)" : "transparent"}`,
        borderRadius: "22px", padding: "28px 24px", textAlign: "center",
        boxShadow: hov ? "0 16px 48px rgba(56,67,71,.1)" : "none",
        transform: hov ? "translateY(-6px)" : "translateY(0)",
        transition: "all .38s cubic-bezier(.34,1.56,.64,1)",
        animation: `fadeUp .6s ${delay}ms ease forwards`, opacity: 0,
      }}
    >
      <div style={{
        width: "64px", height: "64px", borderRadius: "18px",
        background: hov ? "var(--olive)" : "rgba(117,133,69,.12)",
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 18px",
        transition: "background .3s ease",
        boxShadow: hov ? "0 8px 24px rgba(117,133,69,.35)" : "none",
      }}>
        <Icon size={26} color={hov ? "#fff" : "var(--olive)"} />
      </div>
      <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.08rem", fontWeight: 700, color: "var(--charcoal)", marginBottom: "9px" }}>{title}</h3>
      <p style={{ fontSize: ".84rem", color: "var(--muted)", lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

// ─── TEAM CARD ───────────────────────────────────────────────────────────────
function TeamCard({ name, role, img, delay }: { name: string; role: string; img: string; delay: number }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: "22px", overflow: "hidden", background: "#fff",
        boxShadow: hov ? "0 20px 56px rgba(56,67,71,.15)" : "0 4px 18px rgba(56,67,71,.07)",
        transform: hov ? "translateY(-8px)" : "translateY(0)",
        transition: "all .42s cubic-bezier(.34,1.56,.64,1)",
        animation: `fadeUp .6s ${delay}ms ease forwards`, opacity: 0,
      }}
    >
      <div style={{ height: "220px", overflow: "hidden", position: "relative" }}>
        <img src={img} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hov ? "scale(1.07)" : "scale(1)", transition: "transform .5s ease" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(56,67,71,.5),transparent 55%)", opacity: hov ? 1 : 0, transition: "opacity .3s" }} />
      </div>
      <div style={{ padding: "16px 18px 18px" }}>
        <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1rem", fontWeight: 700, color: "var(--charcoal)", marginBottom: "3px" }}>{name}</div>
        <div style={{ fontSize: ".76rem", color: "var(--olive)", fontWeight: 600, letterSpacing: ".06em" }}>{role}</div>
      </div>
    </div>
  );
}

// ─── TIMELINE ITEM ────────────────────────────────────────────────────────────
function TimelineItem({ year, title, desc, side, delay }: { year: string; title: string; desc: string; side: "left" | "right"; delay: number }) {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "1fr 60px 1fr", gap: "0", alignItems: "center",
      animation: `fadeUp .6s ${delay}ms ease forwards`, opacity: 0,
    }}>
      {side === "left" ? (
        <>
          <div style={{ textAlign: "right", paddingRight: "28px" }}>
            <div style={{ fontSize: ".64rem", fontWeight: 700, letterSpacing: ".14em", color: "var(--olive)", textTransform: "uppercase" as const, marginBottom: "5px" }}>{year}</div>
            <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1rem", fontWeight: 700, color: "var(--charcoal)", marginBottom: "6px" }}>{title}</h3>
            <p style={{ fontSize: ".82rem", color: "var(--muted)", lineHeight: 1.6 }}>{desc}</p>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: "14px", height: "14px", borderRadius: "50%", background: "var(--olive)", border: "3px solid var(--ivory)", boxShadow: "0 0 0 2px var(--olive)" }} />
          </div>
          <div />
        </>
      ) : (
        <>
          <div />
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: "14px", height: "14px", borderRadius: "50%", background: "var(--charcoal)", border: "3px solid var(--ivory)", boxShadow: "0 0 0 2px var(--charcoal)" }} />
          </div>
          <div style={{ paddingLeft: "28px" }}>
            <div style={{ fontSize: ".64rem", fontWeight: 700, letterSpacing: ".14em", color: "var(--charcoal)", textTransform: "uppercase" as const, marginBottom: "5px" }}>{year}</div>
            <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1rem", fontWeight: 700, color: "var(--charcoal)", marginBottom: "6px" }}>{title}</h3>
            <p style={{ fontSize: ".82rem", color: "var(--muted)", lineHeight: 1.6 }}>{desc}</p>
          </div>
        </>
      )}
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{--cream:#f8ecde;--ivory:#f7f5e8;--charcoal:#384347;--olive:#758545;--olive2:#8fa35a;--gold:#c4a45a;--muted:#8a9094}
        html{scroll-behavior:smooth}
        body{font-family:'DM Sans',sans-serif;background:var(--ivory);color:var(--charcoal);overflow-x:hidden}
        @keyframes fadeUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes scaleIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
        @keyframes floatUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:var(--ivory)}
        ::-webkit-scrollbar-thumb{background:var(--charcoal);border-radius:3px}
        @media(max-width:768px){
          .two-col{grid-template-columns:1fr!important}
          .four-col{grid-template-columns:repeat(2,1fr)!important}
          .three-col{grid-template-columns:1fr!important}
          .timeline-grid{grid-template-columns:1fr!important}
        }
      `}</style>

      <Navbar />

      {/* ── HERO ── */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=80"
          alt="About Verdana"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(248,236,222,.97) 0%, rgba(247,245,232,.9) 40%, rgba(234,240,230,.6) 68%, rgba(117,133,69,.25) 100%)" }} />
        <div style={{ position: "absolute", top: "-80px", right: "-60px", width: "420px", height: "420px", borderRadius: "50%", border: "2px solid rgba(117,133,69,.1)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-60px", right: "30%", width: "240px", height: "240px", borderRadius: "50%", border: "2px solid rgba(196,164,90,.12)", pointerEvents: "none" }} />

        <div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "80px 28px 72px" }}>
          <div style={{ display: "flex", gap: "7px", alignItems: "center", fontSize: ".76rem", marginBottom: "24px", animation: "fadeUp .5s ease forwards", opacity: 0 }}>
            <Link href="/" style={{ color: "var(--olive)", textDecoration: "none", fontWeight: 600 }}>Home</Link>
            <span style={{ color: "var(--muted)" }}>›</span>
            <span style={{ color: "var(--charcoal)", fontWeight: 700 }}>Our Story</span>
          </div>

          <div style={{ maxWidth: "620px", animation: "fadeUp .6s .1s ease forwards", opacity: 0 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", background: "rgba(117,133,69,.14)", borderRadius: "50px", padding: "5px 14px 5px 8px", marginBottom: "20px" }}>
              <span style={{ background: "var(--olive)", color: "#fff", borderRadius: "50px", padding: "2px 10px", fontSize: ".6rem", fontWeight: 700, letterSpacing: ".1em" }}>EST. 2019</span>
              <span style={{ fontSize: ".74rem", color: "var(--olive)", fontWeight: 600 }}>Verdana Artisan Goods</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(2.6rem,5vw,4.2rem)", fontWeight: 700, color: "var(--charcoal)", lineHeight: 1.05, marginBottom: "18px" }}>
              Our <em style={{ color: "var(--olive)", fontStyle: "italic" }}>Story</em>
            </h1>
            <p style={{ color: "#6a7275", fontSize: "1rem", lineHeight: 1.75, maxWidth: "500px" }}>
              Verdana was born from a simple idea: connect people with beautiful, thoughtfully crafted goods that honor traditional artisanship and sustainable practices.
            </p>
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", gap: "12px", marginTop: "36px", flexWrap: "wrap", animation: "fadeUp .6s .2s ease forwards", opacity: 0 }}>
            {[["🌿", "Eco Packaging"], ["🤝", "Fair Trade"], ["⭐", "500+ Artisans"], ["🚚", "Carbon Neutral"]].map(([icon, label]) => (
              <div key={label as string} style={{ display: "flex", alignItems: "center", gap: "7px", background: "rgba(255,255,255,.75)", backdropFilter: "blur(10px)", border: "1.5px solid rgba(255,255,255,.8)", borderRadius: "50px", padding: "7px 16px", fontSize: ".78rem", fontWeight: 600, color: "var(--charcoal)", boxShadow: "0 2px 12px rgba(56,67,71,.08)" }}>
                <span>{icon}</span>{label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── STORY SECTION ── */}
      <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "80px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "center" }} className="two-col">
          {/* Images stacked */}
          <div style={{ position: "relative", animation: "fadeUp .7s .05s ease forwards", opacity: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
              alt="Our workshop"
              style={{ width: "100%", height: "420px", objectFit: "cover", borderRadius: "28px" }}
            />
            {/* Floating inset card */}
            <div style={{ position: "absolute", bottom: "-24px", right: "-24px", background: "#fff", borderRadius: "20px", padding: "16px 20px", boxShadow: "0 12px 40px rgba(56,67,71,.16)", animation: "floatUp 4s ease-in-out infinite", minWidth: "180px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(117,133,69,.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Heart size={18} color="var(--olive)" />
                </div>
                <div>
                  <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.2rem", fontWeight: 700, color: "var(--charcoal)", lineHeight: 1 }}>12K+</div>
                  <div style={{ fontSize: ".68rem", color: "var(--muted)", fontWeight: 600, letterSpacing: ".06em" }}>HAPPY CUSTOMERS</div>
                </div>
              </div>
            </div>
            {/* Top-left tag */}
            <div style={{ position: "absolute", top: "20px", left: "20px", background: "var(--olive)", color: "#fff", borderRadius: "50px", padding: "6px 16px", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".08em" }}>
              Est. 2019
            </div>
          </div>

          <div style={{ animation: "fadeUp .7s .15s ease forwards", opacity: 0 }}>
            <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" as const, color: "var(--olive)", marginBottom: "12px" }}>Our Mission</div>
            <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.7rem,3vw,2.2rem)", fontWeight: 700, color: "var(--charcoal)", marginBottom: "22px", lineHeight: 1.2 }}>
              A Commitment to <em style={{ fontStyle: "italic" }}>Craft</em>
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "18px", fontSize: ".95rem" }}>
              Every item in our collection is sourced directly from independent artisans and small-batch makers who share our values: quality, sustainability, and fair practices.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "32px", fontSize: ".95rem" }}>
              We visit each workshop personally, building relationships with the people behind the products. This ensures that every piece tells an authentic story and meets our high standards for craftsmanship.
            </p>

            {/* Pull quote */}
            <div style={{ background: "var(--ivory)", borderRadius: "18px", padding: "22px 24px", borderLeft: "4px solid var(--olive)", position: "relative" }}>
              <Quote size={20} color="var(--olive)" style={{ marginBottom: "8px", opacity: .6 }} />
              <p style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1rem", fontStyle: "italic", color: "var(--charcoal)", lineHeight: 1.65 }}>
                "Every purchase is a vote for the kind of world you want to live in — one where makers thrive and crafts endure."
              </p>
              <div style={{ marginTop: "12px", fontSize: ".75rem", fontWeight: 700, color: "var(--olive)", letterSpacing: ".06em" }}>— Sofia Mercer, Founder</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── VALUES ── */}
      <div style={{ background: "var(--cream)", padding: "80px 28px" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px", animation: "fadeUp .6s ease forwards", opacity: 0 }}>
            <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" as const, color: "var(--olive)", marginBottom: "10px" }}>What We Stand For</div>
            <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 700, color: "var(--charcoal)" }}>Our Values</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px" }} className="four-col">
            {[
              { Icon: BadgeCheck, title: "Quality First",     desc: "We only work with makers who prioritize exceptional craftsmanship in every piece.",         delay: 0   },
              { Icon: HandHeart,  title: "Ethical Sourcing",  desc: "Fair wages and safe working conditions for all artisan partners worldwide.",                delay: 80  },
              { Icon: Leaf,       title: "Sustainability",    desc: "Eco-friendly materials and plastic-free, compostable packaging on every order.",            delay: 160 },
              { Icon: Truck,      title: "Carbon Neutral",    desc: "We offset 100% of shipping emissions through verified reforestation projects.",             delay: 240 },
            ].map(({ Icon, title, desc, delay }) => (
              <ValueCard key={title} icon={Icon} title={title} desc={desc} delay={delay} />
            ))}
          </div>
        </div>
      </div>

      {/* ── STATS ── */}
      <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "80px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px", textAlign: "center" }} className="four-col">
          {[
            { target: 500, suffix: "+", label: "Artisan Partners",  sub: "Across 30 countries"     },
            { target: 12,  suffix: "K+", label: "Happy Customers",  sub: "4.9★ average rating"    },
            { target: 48,  suffix: "h",  label: "Avg. Delivery",    sub: "Express options available" },
            { target: 100, suffix: "%",  label: "Eco Packaging",    sub: "Zero plastic waste"       },
          ].map(({ target, suffix, label, sub }) => (
            <div key={label} style={{ background: "#fff", border: "1.5px solid var(--cream)", borderRadius: "22px", padding: "32px 20px", boxShadow: "0 4px 18px rgba(56,67,71,.06)", animation: "fadeUp .6s ease forwards", opacity: 0 }}>
              <Counter target={target} suffix={suffix} />
              <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: ".95rem", fontWeight: 600, color: "var(--charcoal)", marginTop: "8px", marginBottom: "4px" }}>{label}</div>
              <div style={{ fontSize: ".74rem", color: "var(--muted)" }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TIMELINE ── */}
      <div style={{ background: "var(--ivory)", padding: "80px 28px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px", animation: "fadeUp .6s ease forwards", opacity: 0 }}>
            <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" as const, color: "var(--olive)", marginBottom: "10px" }}>How It Started</div>
            <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 700, color: "var(--charcoal)" }}>Our Journey</h2>
          </div>

          {/* Vertical line */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "2px", background: "linear-gradient(to bottom,transparent,var(--cream) 8%,var(--cream) 92%,transparent)", transform: "translateX(-50%)", pointerEvents: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              {[
                { year: "2019", title: "The Idea",         desc: "Sofia visits a Moroccan ceramics workshop and realizes the gap between talented makers and conscious consumers.",       side: "left"  as const, delay: 0   },
                { year: "2020", title: "First 10 Makers",  desc: "Launch with 10 carefully vetted artisan partners, selling 300 handmade pieces in the first month.",                    side: "right" as const, delay: 100 },
                { year: "2021", title: "Eco Pledge",        desc: "Switch to 100% plastic-free, compostable packaging and launch our carbon-offset shipping programme.",                 side: "left"  as const, delay: 100 },
                { year: "2023", title: "500 Partners",      desc: "Reach 500 artisan partnerships across 30 countries, with 12,000+ happy customers and a 4.9-star average.",            side: "right" as const, delay: 100 },
                { year: "2025", title: "What's Next",       desc: "Launching a maker residency programme to fund emerging artisans and expand our community-supported craft initiative.", side: "left"  as const, delay: 100 },
              ].map((item) => (
                <TimelineItem key={item.year} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── TEAM ── */}
      <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "80px 28px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px", animation: "fadeUp .6s ease forwards", opacity: 0 }}>
          <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" as const, color: "var(--olive)", marginBottom: "10px" }}>The People</div>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 700, color: "var(--charcoal)" }}>Meet the Team</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "22px" }} className="four-col">
          {[
            { name: "Sofia Mercer",   role: "Founder & CEO",        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80", delay: 0   },
            { name: "Daniel Osei",    role: "Head of Partnerships",  img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", delay: 80  },
            { name: "Mia Tanaka",     role: "Creative Director",     img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80", delay: 160 },
            { name: "Ravi Patel",     role: "Sustainability Lead",   img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80", delay: 240 },
          ].map(t => <TeamCard key={t.name} {...t} />)}
        </div>
      </div>

      {/* ── PRESS / TRUST STRIP ── */}
      <div style={{ background: "var(--cream)", padding: "40px 28px" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" as const, color: "var(--muted)", marginBottom: "24px" }}>As Seen In</div>
          <div style={{ display: "flex", gap: "40px", justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
            {["Vogue Living", "Monocle", "Kinfolk", "Dezeen", "Wallpaper*"].map(pub => (
              <span key={pub} style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.05rem", fontWeight: 600, color: "var(--charcoal)", opacity: .4, letterSpacing: ".02em" }}>{pub}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <section style={{ padding: "80px 28px", background: "linear-gradient(135deg,var(--charcoal),#4a5a60)", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase" as const, color: "rgba(117,133,69,.9)", marginBottom: "16px" }}>Join Us</div>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#fff", marginBottom: "16px", lineHeight: 1.2 }}>
            Every Purchase Supports<br />Independent Makers
          </h2>
          <p style={{ color: "rgba(255,255,255,.65)", marginBottom: "32px", lineHeight: 1.7, fontSize: ".97rem" }}>
            Help preserve traditional crafts and sustain the communities behind them. Every item is a story worth telling.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/products">
              <button style={{ display: "flex", alignItems: "center", gap: "8px", background: "#fff", color: "var(--charcoal)", border: "none", borderRadius: "50px", padding: "14px 32px", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: ".92rem", cursor: "pointer", transition: "all .25s ease" }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--cream)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.transform = "translateY(0)"; }}
              >Shop Our Collection <ArrowRight size={16} /></button>
            </Link>
            <Link href="/collections">
              <button style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,.35)", borderRadius: "50px", padding: "14px 32px", fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: ".92rem", cursor: "pointer", transition: "all .25s ease" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#fff"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.35)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >View Collections</button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}