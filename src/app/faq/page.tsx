// src/app/faq/page.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown, ChevronUp, Search, Mail, Phone, MessageCircle, HelpCircle, ShoppingBag, Truck, CreditCard, RotateCcw, Package, Shield, Users, Sparkles, ArrowRight } from "lucide-react";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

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

  const categories = [
    { id: "all", name: "All Questions", icon: <HelpCircle size={14} /> },
    { id: "products", name: "Products", icon: <Package size={14} /> },
    { id: "shipping", name: "Shipping", icon: <Truck size={14} /> },
    { id: "returns", name: "Returns", icon: <RotateCcw size={14} /> },
    { id: "payments", name: "Payments", icon: <CreditCard size={14} /> },
    { id: "account", name: "Account", icon: <Users size={14} /> },
  ];

  const faqs = [
    { 
      q: "What materials are your products made from?", 
      a: "We prioritize natural, sustainable materials like organic cotton, FSC-certified wood, recycled glass, and plant-based dyes. Each product listing includes specific material information.",
      category: "products",
      icon: "🌿"
    },
    { 
      q: "Do you offer international shipping?", 
      a: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location and will be calculated at checkout.",
      category: "shipping",
      icon: "🌍"
    },
    { 
      q: "What is your return policy?", 
      a: "We offer 30-day returns on all unused items in original packaging. Simply contact our support team to initiate a return. Return shipping is free for domestic orders.",
      category: "returns",
      icon: "🔄"
    },
    { 
      q: "How long does shipping take?", 
      a: "Domestic orders typically arrive within 3-7 business days. International orders may take 10-20 business days depending on customs processing.",
      category: "shipping",
      icon: "⏱️"
    },
    { 
      q: "Are your products gift wrapped?", 
      a: "Yes! At checkout, you can select gift wrapping for an additional PKR 500. We'll include a handwritten note and eco-friendly packaging.",
      category: "products",
      icon: "🎁"
    },
    { 
      q: "How do I track my order?", 
      a: "Once your order ships, you'll receive a tracking number via email. You can also track your order from your account dashboard.",
      category: "account",
      icon: "📍"
    },
    { 
      q: "Do you offer wholesale pricing?", 
      a: "Yes, we work with retailers interested in carrying our products. Please contact our wholesale team at wholesale@verdana.com for more information.",
      category: "products",
      icon: "💳"
    },
    { 
      q: "How are your artisans compensated?", 
      a: "We believe in fair trade practices. All our artisan partners receive fair wages, safe working conditions, and long-term partnerships. We visit each workshop regularly to ensure standards are met.",
      category: "account",
      icon: "🤝"
    },
    { 
      q: "What payment methods do you accept?", 
      a: "We accept Cash on Delivery (COD), Credit/Debit cards (Visa, Mastercard), and mobile wallets (EasyPaisa, JazzCash).",
      category: "payments",
      icon: "💳"
    },
    { 
      q: "How can I create an account?", 
      a: "You can create an account by clicking on the 'Sign Up' button in the top right corner. You'll need to provide your name, email address, and create a password.",
      category: "account",
      icon: "👤"
    },
    { 
      q: "Do you have a physical store?", 
      a: "Yes, we have a showroom located at 123 Artisan Lane, Brooklyn, NY 11201. Visit us to experience our products in person!",
      category: "account",
      icon: "🏬"
    },
    { 
      q: "How do I contact customer support?", 
      a: "You can reach us via email at support@verdana.com, call us at +1 (234) 567-890, or use our contact form on the Contact Us page.",
      category: "account",
      icon: "📞"
    },
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'products': return colors.olive;
      case 'shipping': return colors.gold;
      case 'returns': return colors.terra;
      case 'payments': return colors.charcoal;
      default: return colors.muted;
    }
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div style={{ 
        position: "relative", 
        overflow: "hidden", 
        background: colors.ivory, 
        padding: "60px 28px 50px" 
      }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: "300px", height: "300px", borderRadius: "50%", background: "rgba(117,133,69,0.05)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: "250px", height: "250px", borderRadius: "50%", background: "rgba(196,164,90,0.04)", pointerEvents: "none" }} />
        
        <div style={{ maxWidth: "1320px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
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
            }}>KNOWLEDGE BASE</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>FAQ & Support</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Frequently Asked <em style={{ color: colors.olive, fontStyle: "italic" }}>Questions</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            Find answers to common questions about our products, shipping, and policies.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Search Bar */}
        <div style={{ marginBottom: "32px" }}>
          <div style={{ position: "relative", maxWidth: "500px", margin: "0 auto" }}>
            <Search size={18} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: colors.muted }} />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 20px 14px 48px",
                border: `1.5px solid ${colors.cream}`,
                borderRadius: "50px",
                outline: "none",
                fontSize: ".9rem",
                background: colors.white,
                transition: "all 0.2s ease"
              }}
              onFocus={(e) => e.target.style.borderColor = colors.olive}
              onBlur={(e) => e.target.style.borderColor = colors.cream}
            />
          </div>
        </div>

        {/* Category Filters */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "40px"
        }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 18px",
                background: selectedCategory === cat.id ? colors.olive : "transparent",
                color: selectedCategory === cat.id ? colors.white : colors.charcoal,
                border: `1.5px solid ${selectedCategory === cat.id ? colors.olive : colors.cream}`,
                borderRadius: "40px",
                fontSize: ".8rem",
                fontWeight: selectedCategory === cat.id ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div style={{ marginBottom: "60px" }}>
          {filteredFaqs.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "60px 20px",
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`
            }}>
              <Search size={48} color={colors.muted} style={{ marginBottom: "16px" }} />
              <h3 style={{ fontSize: "1.2rem", color: colors.charcoal, marginBottom: "8px" }}>No results found</h3>
              <p style={{ color: colors.muted, fontSize: ".85rem" }}>
                Try different keywords or browse our categories
              </p>
              <button
                onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}
                style={{
                  marginTop: "20px",
                  padding: "8px 24px",
                  background: colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  cursor: "pointer",
                  fontSize: ".85rem"
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq, i) => {
              const isOpen = openIndex === i;
              const categoryColor = getCategoryColor(faq.category);
              
              return (
                <div key={i} style={{
                  marginBottom: "16px",
                  borderRadius: "20px",
                  background: colors.white,
                  border: `1px solid ${isOpen ? colors.olive : colors.cream}`,
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  boxShadow: isOpen ? "0 4px 20px rgba(0,0,0,0.05)" : "none"
                }}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "20px 24px",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "inherit",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: 1 }}>
                      <div style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        background: `rgba(117,133,69,0.08)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.2rem"
                      }}>
                        {faq.icon}
                      </div>
                      <span style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: colors.charcoal,
                        flex: 1,
                        paddingRight: "16px"
                      }}>
                        {faq.q}
                      </span>
                    </div>
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: isOpen ? `rgba(117,133,69,0.1)` : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isOpen ? colors.olive : colors.muted,
                      transition: "all 0.2s ease"
                    }}>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </button>
                  
                  {isOpen && (
                    <div style={{
                      padding: "0 24px 24px 78px",
                      borderTop: `1px solid ${colors.cream}`,
                      animation: "slideDown 0.3s ease"
                    }}>
                      <p style={{
                        color: colors.muted,
                        lineHeight: 1.7,
                        fontSize: ".9rem",
                        marginBottom: "16px"
                      }}>
                        {faq.a}
                      </p>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginTop: "12px"
                      }}>
                        <span style={{
                          fontSize: ".7rem",
                          padding: "3px 10px",
                          borderRadius: "20px",
                          background: `rgba(117,133,69,0.1)`,
                          color: categoryColor
                        }}>
                          {faq.category}
                        </span>
                        <span style={{ fontSize: ".7rem", color: colors.muted }}>
                          Was this helpful?
                        </span>
                        <button style={{
                          padding: "2px 8px",
                          background: "transparent",
                          border: "none",
                          fontSize: ".7rem",
                          cursor: "pointer",
                          color: colors.olive
                        }}>
                          👍 Yes
                        </button>
                        <button style={{
                          padding: "2px 8px",
                          background: "transparent",
                          border: "none",
                          fontSize: ".7rem",
                          cursor: "pointer",
                          color: colors.muted
                        }}>
                          👎 No
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Still Have Questions? */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
          borderRadius: "28px",
          padding: "48px 32px",
          textAlign: "center",
          marginBottom: "48px",
          border: `1px solid ${colors.cream}`
        }}>
          <div style={{
            width: "70px",
            height: "70px",
            borderRadius: "35px",
            background: `rgba(117,133,69,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px"
          }}>
            <MessageCircle size={32} color={colors.olive} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.6rem",
            color: colors.charcoal,
            marginBottom: "12px"
          }}>
            Still Have Questions?
          </h2>
          <p style={{ color: colors.muted, marginBottom: "28px", maxWidth: "450px", marginLeft: "auto", marginRight: "auto" }}>
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact">
              <button style={{
                background: colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "50px",
                padding: "12px 32px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
              onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                Contact Us <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/account/notifications">
              <button style={{
                background: "transparent",
                color: colors.charcoal,
                border: `1.5px solid ${colors.cream}`,
                borderRadius: "50px",
                padding: "12px 32px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.olive;
                e.currentTarget.style.color = colors.olive;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.cream;
                e.currentTarget.style.color = colors.charcoal;
              }}>
                View Notifications
              </button>
            </Link>
          </div>
        </div>

        {/* Quick Support Links */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px"
        }}>
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            textAlign: "center",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <Mail size={24} color={colors.olive} style={{ marginBottom: "12px" }} />
            <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Email Support</h4>
            <p style={{ fontSize: ".75rem", color: colors.muted, marginBottom: "8px" }}>24/7 response within 24h</p>
            <a href="mailto:support@verdana.com" style={{ color: colors.olive, textDecoration: "none", fontSize: ".8rem" }}>support@verdana.com</a>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            textAlign: "center",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <Phone size={24} color={colors.olive} style={{ marginBottom: "12px" }} />
            <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Phone Support</h4>
            <p style={{ fontSize: ".75rem", color: colors.muted, marginBottom: "8px" }}>Mon-Fri, 9am-6pm</p>
            <a href="tel:+1234567890" style={{ color: colors.olive, textDecoration: "none", fontSize: ".8rem" }}>+1 (234) 567-890</a>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            textAlign: "center",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <MessageCircle size={24} color={colors.olive} style={{ marginBottom: "12px" }} />
            <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Live Chat</h4>
            <p style={{ fontSize: ".75rem", color: colors.muted, marginBottom: "8px" }}>Available 24/7</p>
            <button style={{ color: colors.olive, background: "transparent", border: "none", fontSize: ".8rem", cursor: "pointer" }}>Start Chat →</button>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <section style={{ 
        padding: "60px 28px", 
        background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}dd 100%)`,
        textAlign: "center",
        marginTop: "20px"
      }}>
        <div style={{ maxWidth: "520px", margin: "0 auto" }}>
          <div style={{
            width: "70px",
            height: "70px",
            borderRadius: "35px",
            background: "rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "2rem",
            margin: "0 auto 20px"
          }}>
            ✉️
          </div>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: "1.6rem", 
            marginBottom: "12px",
            color: "#fff"
          }}>Stay Updated</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "24px" }}>
            Subscribe for product launches, artisan stories, and exclusive offers.
          </p>
          <div style={{ display: "flex", gap: "12px", maxWidth: "420px", margin: "0 auto", flexWrap: "wrap" }}>
            <input 
              type="email" 
              placeholder="your@email.com" 
              style={{ 
                flex: 1, 
                padding: "14px 20px", 
                borderRadius: "50px", 
                border: "none",
                background: "rgba(255,255,255,0.95)",
                outline: "none",
                fontSize: ".9rem"
              }} 
            />
            <button style={{ 
              background: colors.olive, 
              color: "#fff", 
              border: "none", 
              borderRadius: "50px", 
              padding: "14px 28px", 
              cursor: "pointer",
              fontWeight: 600,
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.white}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.olive}>
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
      
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}