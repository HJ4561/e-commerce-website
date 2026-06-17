// src/app/contact/page.tsx
"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Clock, Send, ArrowRight, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Color constants matching other pages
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div style={{ 
        position: "relative", 
        overflow: "hidden", 
        background: colors.ivory, 
        padding: "40px 28px" 
      }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", textAlign: "center" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            background: "rgba(117,133,69,.12)",
            borderRadius: "50px",
            padding: "5px 14px 5px 8px",
            marginBottom: "20px"
          }}>
            <span style={{ 
              background: colors.olive, 
              color: "#fff", 
              borderRadius: "50px", 
              padding: "2px 10px", 
              fontSize: ".6rem", 
              fontWeight: 700, 
              letterSpacing: ".1em" 
            }}>GET IN TOUCH</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>We'd love to hear from you</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Contact <em style={{ color: colors.olive, fontStyle: "italic" }}>Us</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            Have questions? We're here to help. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }} className="contact-grid-responsive">
          {/* Contact Form */}
          <div>
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "32px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
            }}>
              <h2 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "1.3rem", 
                color: colors.charcoal,
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}>
                <Mail size={20} color={colors.olive} />
                Send Us a Message
              </h2>
              
              {submitted && (
                <div style={{
                  background: `rgba(117,133,69,0.1)`,
                  color: colors.olive,
                  padding: "14px 16px",
                  borderRadius: "12px",
                  marginBottom: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: ".85rem"
                }}>
                  <CheckCircle size={18} />
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={formData.name} 
                  onChange={e => setFormData({ ...formData, name: e.target.value })} 
                  required 
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    borderRadius: "14px",
                    border: `1.5px solid ${colors.cream}`,
                    background: colors.white,
                    fontSize: ".9rem",
                    outline: "none",
                    transition: "all 0.2s ease"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = colors.olive;
                    e.target.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = colors.cream;
                    e.target.style.boxShadow = "none";
                  }}
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={formData.email} 
                  onChange={e => setFormData({ ...formData, email: e.target.value })} 
                  required 
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    borderRadius: "14px",
                    border: `1.5px solid ${colors.cream}`,
                    background: colors.white,
                    fontSize: ".9rem",
                    outline: "none",
                    transition: "all 0.2s ease"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = colors.olive;
                    e.target.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = colors.cream;
                    e.target.style.boxShadow = "none";
                  }}
                />
                <input 
                  type="text" 
                  placeholder="Subject" 
                  value={formData.subject} 
                  onChange={e => setFormData({ ...formData, subject: e.target.value })} 
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    borderRadius: "14px",
                    border: `1.5px solid ${colors.cream}`,
                    background: colors.white,
                    fontSize: ".9rem",
                    outline: "none",
                    transition: "all 0.2s ease"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = colors.olive;
                    e.target.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = colors.cream;
                    e.target.style.boxShadow = "none";
                  }}
                />
                <textarea 
                  placeholder="Your Message" 
                  value={formData.message} 
                  onChange={e => setFormData({ ...formData, message: e.target.value })} 
                  required 
                  rows={5} 
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    borderRadius: "14px",
                    border: `1.5px solid ${colors.cream}`,
                    background: colors.white,
                    fontSize: ".9rem",
                    fontFamily: "inherit",
                    resize: "vertical",
                    outline: "none",
                    transition: "all 0.2s ease"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = colors.olive;
                    e.target.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = colors.cream;
                    e.target.style.boxShadow = "none";
                  }}
                />
                <button 
                  type="submit" 
                  disabled={loading}
                  style={{
                    background: colors.charcoal,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    padding: "14px",
                    fontSize: ".9rem",
                    fontWeight: 600,
                    cursor: loading ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    transition: "all 0.2s ease",
                    opacity: loading ? 0.7 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) e.currentTarget.style.background = colors.olive;
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) e.currentTarget.style.background = colors.charcoal;
                  }}
                >
                  {loading ? 'Sending...' : 'Send Message'} 
                  {!loading && <Send size={16} />}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "32px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
            }}>
              <h2 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "1.3rem", 
                color: colors.charcoal,
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}>
                <Phone size={20} color={colors.olive} />
                Contact Information
              </h2>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "28px", marginBottom: "32px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: `rgba(117,133,69,0.1)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Mail size={22} color={colors.olive} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Email</div>
                    <a href="mailto:hello@verdana.com" style={{ color: colors.muted, textDecoration: "none", fontSize: ".85rem", transition: "color 0.2s ease" }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}>
                      hello@verdana.com
                    </a>
                  </div>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: `rgba(232,76,30,0.1)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Phone size={22} color={colors.terra} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Phone</div>
                    <a href="tel:+15551234567" style={{ color: colors.muted, textDecoration: "none", fontSize: ".85rem", transition: "color 0.2s ease" }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}>
                      (555) 123-4567
                    </a>
                  </div>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: `rgba(196,164,90,0.1)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <MapPin size={22} color={colors.gold} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Studio Location</div>
                    <p style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.5 }}>123 Artisan Lane, Brooklyn, NY 11201</p>
                  </div>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: `rgba(117,133,69,0.1)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <Clock size={22} color={colors.olive} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Hours</div>
                    <p style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.5 }}>
                      Mon-Fri: 9am - 6pm EST<br />
                      Sat-Sun: Closed
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Press Inquiries */}
              <div style={{
                background: colors.ivory,
                borderRadius: "18px",
                padding: "24px",
                marginTop: "8px"
              }}>
                <h3 style={{ 
                  fontFamily: "'Playfair Display', serif", 
                  fontSize: "1rem", 
                  color: colors.charcoal,
                  marginBottom: "8px"
                }}>Press Inquiries</h3>
                <p style={{ color: colors.muted, fontSize: ".8rem", marginBottom: "12px", lineHeight: 1.6 }}>
                  For media and partnership opportunities, please contact our press team.
                </p>
                <a 
                  href="mailto:press@verdana.com" 
                  style={{ 
                    color: colors.olive, 
                    textDecoration: "none",
                    fontSize: ".85rem",
                    fontWeight: 500,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "gap 0.2s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.gap = "10px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.gap = "6px";
                  }}
                >
                  press@verdana.com <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div style={{ marginTop: "20px" }}>
        <div style={{
          height: "300px",
          background: colors.ivory,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "20px",
          margin: "0 28px",
          overflow: "hidden",
          border: `1px solid ${colors.cream}`
        }}>
          <div style={{ textAlign: "center" }}>
            <MapPin size={48} color={colors.muted} />
            <p style={{ color: colors.muted, marginTop: "12px" }}>Interactive Map Coming Soon</p>
            <p style={{ color: colors.muted, fontSize: ".75rem" }}>123 Artisan Lane, Brooklyn, NY 11201</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section style={{ 
        padding: "60px 28px", 
        background: `linear-gradient(135deg, ${colors.charcoal}, #4a5a60)`, 
        textAlign: "center",
        marginTop: "48px"
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: "1.8rem", 
            color: "#fff", 
            marginBottom: "16px" 
          }}>Visit Our Showroom</h2>
          <p style={{ color: "rgba(255,255,255,.7)", marginBottom: "24px", lineHeight: 1.6 }}>
            Experience our products in person at our Brooklyn location.
          </p>
          <button 
            style={{ 
              background: "#fff", 
              color: colors.charcoal, 
              border: "none", 
              borderRadius: "50px", 
              padding: "14px 36px", 
              fontWeight: 700, 
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.cream;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#fff";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Get Directions <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <Footer />
      
      <style>{`
        @media (max-width: 900px) {
          .contact-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </>
  );
}