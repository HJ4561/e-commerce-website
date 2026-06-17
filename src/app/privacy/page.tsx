// src/app/privacy/page.tsx
"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Eye, Share2, Settings, Cookie, Mail, Lock, Database, Globe, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PrivacyPage() {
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

  const sections = [
    {
      id: "information",
      title: "Information We Collect",
      icon: <Database size={22} color={colors.olive} />,
      content: "When you visit our website or make a purchase, we collect personal information that you provide to us, such as your name, email address, shipping address, payment information, and order history. We also automatically collect certain information about your device, including IP address, browser type, and how you interact with our site."
    },
    {
      id: "usage",
      title: "How We Use Your Information",
      icon: <Settings size={22} color={colors.olive} />,
      content: "We use your information to:",
      list: [
        "Process and fulfill your orders",
        "Communicate with you about your order",
        "Send you marketing communications (with your consent)",
        "Improve our website and customer experience",
        "Prevent fraud and ensure security"
      ]
    },
    {
      id: "sharing",
      title: "Sharing Your Information",
      icon: <Share2 size={22} color={colors.olive} />,
      content: "We do not sell your personal information. We share your information with trusted third parties only when necessary to operate our business, such as shipping carriers, payment processors, and email service providers. All third parties are required to protect your information and use it only for the services they provide to us."
    },
    {
      id: "rights",
      title: "Your Rights",
      icon: <Shield size={22} color={colors.olive} />,
      content: "You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time by clicking the unsubscribe link in our emails or contacting us directly."
    },
    {
      id: "cookies",
      title: "Cookies",
      icon: <Cookie size={22} color={colors.olive} />,
      content: "We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie preferences through your browser settings."
    },
    {
      id: "contact",
      title: "Contact Us",
      icon: <Mail size={22} color={colors.olive} />,
      content: "If you have any questions about this privacy policy, please contact us at privacy@verdana.com or by mail at 123 Artisan Lane, Brooklyn, NY 11201."
    }
  ];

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
        {/* Decorative circles */}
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
            }}>LEGAL</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Your privacy matters</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Privacy <em style={{ color: colors.olive, fontStyle: "italic" }}>Policy</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            We are committed to protecting your personal information and your right to privacy.
          </p>
          <p style={{ color: colors.muted, fontSize: ".8rem", marginTop: "16px" }}>
            Last updated: March 15, 2025
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Quick Navigation */}
        <div style={{
          background: colors.white,
          borderRadius: "20px",
          border: `1px solid ${colors.cream}`,
          padding: "20px 28px",
          marginBottom: "40px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "16px"
        }}>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                background: "transparent",
                border: `1px solid ${colors.cream}`,
                borderRadius: "30px",
                fontSize: ".75rem",
                color: colors.charcoal,
                textDecoration: "none",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.olive;
                e.currentTarget.style.borderColor = colors.olive;
                e.currentTarget.style.color = colors.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = colors.cream;
                e.currentTarget.style.color = colors.charcoal;
              }}
            >
              {section.icon}
              {section.title}
            </a>
          ))}
        </div>

        {/* Policy Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {sections.map((section, index) => (
            <div
              key={section.id}
              id={section.id}
              style={{
                background: colors.white,
                borderRadius: "24px",
                border: `1px solid ${colors.cream}`,
                padding: "32px",
                transition: "all 0.3s ease",
                animation: `fadeUp 0.4s ${index * 80}ms ease forwards`,
                opacity: 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "20px",
                paddingBottom: "16px",
                borderBottom: `2px solid ${colors.cream}`
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  background: `rgba(117,133,69,0.1)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  {section.icon}
                </div>
                <h2 style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: colors.charcoal,
                  margin: 0
                }}>
                  {section.title}
                </h2>
              </div>
              
              {section.list ? (
                <>
                  <p style={{ color: colors.muted, lineHeight: 1.7, marginBottom: "16px" }}>
                    {section.content}
                  </p>
                  <ul style={{
                    color: colors.muted,
                    lineHeight: 1.8,
                    paddingLeft: "24px",
                    listStyle: "none"
                  }}>
                    {section.list.map((item, idx) => (
                      <li key={idx} style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
                        <CheckCircle size={14} color={colors.olive} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p style={{ color: colors.muted, lineHeight: 1.7 }}>
                  {section.content}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Summary Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "48px",
          marginBottom: "48px"
        }}>
          <div style={{
            background: colors.ivory,
            borderRadius: "20px",
            padding: "24px",
            textAlign: "center"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: colors.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Lock size={22} color={colors.olive} />
            </div>
            <h3 style={{ fontSize: ".9rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Data Security</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Your data is encrypted and protected</p>
          </div>
          <div style={{
            background: colors.ivory,
            borderRadius: "20px",
            padding: "24px",
            textAlign: "center"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: colors.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Globe size={22} color={colors.olive} />
            </div>
            <h3 style={{ fontSize: ".9rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>GDPR Compliant</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>We follow global privacy standards</p>
          </div>
          <div style={{
            background: colors.ivory,
            borderRadius: "20px",
            padding: "24px",
            textAlign: "center"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: colors.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Eye size={22} color={colors.olive} />
            </div>
            <h3 style={{ fontSize: ".9rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Transparent</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Clear about data usage</p>
          </div>
          <div style={{
            background: colors.ivory,
            borderRadius: "20px",
            padding: "24px",
            textAlign: "center"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: colors.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Clock size={22} color={colors.olive} />
            </div>
            <h3 style={{ fontSize: ".9rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Regular Updates</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Policy reviewed regularly</p>
          </div>
        </div>

        {/* Contact Section */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}dd 100%)`,
          borderRadius: "28px",
          padding: "40px",
          textAlign: "center",
          color: colors.white
        }}>
          <Mail size={40} color={colors.gold} style={{ marginBottom: "16px" }} />
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            marginBottom: "12px"
          }}>
            Have Questions About Our Privacy Policy?
          </h2>
          <p style={{ opacity: 0.8, marginBottom: "24px", maxWidth: "450px", marginLeft: "auto", marginRight: "auto" }}>
            Our team is here to help you understand how we protect your privacy.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <a href="mailto:privacy@verdana.com">
              <button style={{
                padding: "12px 28px",
                background: colors.white,
                color: colors.charcoal,
                border: "none",
                borderRadius: "50px",
                cursor: "pointer",
                fontWeight: 600,
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.gold;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = colors.white;
                e.currentTarget.style.transform = "translateY(0)";
              }}>
                Email Privacy Team
              </button>
            </a>
            <Link href="/contact">
              <button style={{
                padding: "12px 28px",
                background: "transparent",
                color: colors.white,
                border: `1.5px solid ${colors.white}`,
                borderRadius: "50px",
                cursor: "pointer",
                fontWeight: 600,
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}>
                Contact Support
              </button>
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  );
}