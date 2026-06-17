"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function JournalPage() {
  const posts = [
    { title: "The Art of Slow Living", excerpt: "How to bring mindfulness and intention into your daily routines.", date: "March 10, 2025", readTime: "5 min read", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80", slug: "slow-living" },
    { title: "Meet the Makers: Ceramicist Elena Rossi", excerpt: "A glimpse into the workshop of our Italian ceramic partner.", date: "March 5, 2025", readTime: "4 min read", image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600&q=80", slug: "meet-elena" },
    { title: "Sustainable Gift Guide", excerpt: "Thoughtful presents that give back to the planet.", date: "February 28, 2025", readTime: "6 min read", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80", slug: "gift-guide" },
  ];

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 28px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "2.5rem", fontWeight: 700, marginBottom: "16px" }}>The Verdana Journal</h1>
          <p style={{ color: "var(--muted)", maxWidth: "600px", margin: "0 auto" }}>Stories about craft, conscious living, and the makers behind our products.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "32px" }}>
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/journal/${post.slug}`} style={{ textDecoration: "none" }}>
              <div 
                style={{ 
                  borderRadius: "20px", 
                  overflow: "hidden", 
                  background: "#fff", 
                  boxShadow: "0 5px 20px rgba(56,67,71,.07)", 
                  transition: "transform .3s ease", 
                  animation: `fadeUp .5s ${i * 80}ms ease forwards`, 
                  opacity: 0 
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "translateY(0)"}
              >
                <img src={post.image} alt={post.title} style={{ width: "100%", height: "220px", objectFit: "cover" }} />
                <div style={{ padding: "24px" }}>
                  <p style={{ fontSize: ".75rem", color: "var(--muted)", marginBottom: "8px" }}>{post.date} • {post.readTime}</p>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.2rem", marginBottom: "12px", color: "var(--charcoal)" }}>{post.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.6 }}>{post.excerpt}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <section style={{ padding: "60px 28px", background: "var(--ivory)", textAlign: "center" }}>
        <div style={{ maxWidth: "520px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.5rem", marginBottom: "16px" }}>Subscribe to Our Newsletter</h2>
          <p style={{ color: "var(--muted)", marginBottom: "24px" }}>Get the latest stories and product launches delivered to your inbox.</p>
          <div style={{ display: "flex", gap: "12px" }}>
            <input type="email" placeholder="your@email.com" style={{ flex: 1, padding: "14px", borderRadius: "50px", border: "2px solid var(--cream)" }} />
            <button style={{ background: "var(--charcoal)", color: "#fff", border: "none", borderRadius: "50px", padding: "14px 28px", cursor: "pointer" }}>Subscribe</button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}