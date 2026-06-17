// src/app/terms/page.tsx
"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  FileText, Shield, CreditCard, Truck, RefreshCcw, 
  Copyright, AlertCircle, Globe, Clock, Mail, ArrowRight,
  CheckCircle, BookOpen, Scale, Lock
} from "lucide-react";

export default function TermsPage() {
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
      id: "acceptance",
      title: "Acceptance of Terms",
      icon: <CheckCircle size={22} color={colors.olive} />,
      content: "By accessing or using the Verdana website, you agree to be bound by these Terms of Service. If you do not agree to all the terms, you may not access the website or use any services.",
      details: [
        "This agreement applies to all visitors, users, and others who access the service",
        "By using our service, you represent that you are at least 18 years of age",
        "We reserve the right to refuse service to anyone for any reason at any time"
      ]
    },
    {
      id: "products",
      title: "Products and Pricing",
      icon: <Tag size={22} color={colors.olive} />,
      content: "All products are subject to availability. We reserve the right to discontinue any product at any time. Prices are subject to change without notice. We make every effort to display product colors and details accurately, but we cannot guarantee that your monitor's display will be accurate.",
      details: [
        "Product descriptions and images are for illustrative purposes only",
        "Actual products may vary slightly from images shown",
        "All prices are in PKR (Pakistani Rupee) unless otherwise stated"
      ]
    },
    {
      id: "orders",
      title: "Orders and Payment",
      icon: <CreditCard size={22} color={colors.olive} />,
      content: "We reserve the right to refuse or cancel any order for any reason, including product availability, errors in pricing, or suspected fraud. Payment must be received in full before your order is processed.",
      details: [
        "Order confirmation emails are automatically generated and subject to verification",
        "We accept Cash on Delivery, Credit/Debit cards, and mobile wallets",
        "Fraudulent orders will be reported to the relevant authorities"
      ]
    },
    {
      id: "shipping",
      title: "Shipping and Delivery",
      icon: <Truck size={22} color={colors.olive} />,
      content: "Shipping times are estimates and not guaranteed. We are not responsible for delays caused by shipping carriers or customs. Risk of loss passes to you upon delivery of your order to the carrier.",
      details: [
        "Delivery estimates are based on business days, excluding holidays",
        "Tracking information will be provided once the order ships",
        "International shipments may be subject to customs clearance delays"
      ]
    },
    {
      id: "returns",
      title: "Returns and Refunds",
      icon: <RefreshCcw size={22} color={colors.olive} />,
      content: "Please refer to our Return Policy for detailed information about returns and refunds.",
      details: [
        "Returns must be initiated within 30 days of delivery",
        "Items must be unused and in original packaging",
        "Refunds are processed within 5-7 business days after inspection"
      ]
    },
    {
      id: "intellectual",
      title: "Intellectual Property",
      icon: <Copyright size={22} color={colors.olive} />,
      content: "All content on this site, including text, images, logos, and product designs, is the property of Verdana or our artisan partners and is protected by copyright laws.",
      details: [
        "Unauthorized use of any content is strictly prohibited",
        "Artisan designs remain the intellectual property of their creators",
        "Our trademarks may not be used without written permission"
      ]
    },
    {
      id: "liability",
      title: "Limitation of Liability",
      icon: <Shield size={22} color={colors.olive} />,
      content: "To the fullest extent permitted by law, Verdana shall not be liable for any indirect, incidental, or consequential damages arising from your use of our products or services.",
      details: [
        "Our maximum liability is limited to the purchase price of the product",
        "We are not responsible for damages caused by misuse of products",
        "Some jurisdictions do not allow limitation of liability, so this may not apply to you"
      ]
    },
    {
      id: "governing",
      title: "Governing Law",
      icon: <Scale size={22} color={colors.olive} />,
      content: "These terms shall be governed by and construed in accordance with the laws of the State of New York.",
      details: [
        "Any disputes shall be resolved in New York courts",
        "You agree to submit to the personal jurisdiction of such courts",
        "International users are subject to applicable export laws"
      ]
    },
    {
      id: "changes",
      title: "Changes to Terms",
      icon: <Clock size={22} color={colors.olive} />,
      content: "We may update these terms from time to time. The latest version will always be posted on this page. Your continued use of the site after changes constitutes acceptance of the updated terms.",
      details: [
        "We will notify users of significant changes via email",
        "The effective date will be clearly displayed at the top",
        "It is your responsibility to review the terms periodically"
      ]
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
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Terms & conditions</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Terms of <em style={{ color: colors.olive, fontStyle: "italic" }}>Service</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            Please read these terms carefully before using our website or making a purchase
          </p>
          <p style={{ color: colors.muted, fontSize: ".8rem", marginTop: "16px" }}>
            Last updated: March 15, 2025
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Quick Navigation */}
        <div style={{
          background: colors.white,
          borderRadius: "24px",
          border: `1px solid ${colors.cream}`,
          padding: "24px",
          marginBottom: "40px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <BookOpen size={20} color={colors.olive} />
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.charcoal }}>Quick Navigation</h2>
          </div>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px"
          }}>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 18px",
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
        </div>

        {/* Terms Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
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
                animation: `fadeUp 0.4s ${index * 60}ms ease forwards`,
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
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: colors.charcoal,
                  margin: 0
                }}>
                  {section.title}
                </h2>
              </div>
              
              <p style={{ color: colors.muted, lineHeight: 1.7, marginBottom: "16px", fontSize: ".9rem" }}>
                {section.content}
              </p>
              
              <ul style={{
                color: colors.muted,
                lineHeight: 1.8,
                paddingLeft: "20px",
                listStyle: "none"
              }}>
                {section.details.map((detail, idx) => (
                  <li key={idx} style={{ marginBottom: "8px", display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    <CheckCircle size={14} color={colors.olive} style={{ marginTop: "3px", flexShrink: 0 }} />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Summary Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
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
            <h3 style={{ fontSize: ".9rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Secure Transactions</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>256-bit SSL encryption</p>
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
            <h3 style={{ fontSize: ".9rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>International Service</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Shipping to over 100 countries</p>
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
              <AlertCircle size={22} color={colors.olive} />
            </div>
            <h3 style={{ fontSize: ".9rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Dispute Resolution</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Fair and transparent process</p>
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
            Have Questions About Our Terms?
          </h2>
          <p style={{ opacity: 0.8, marginBottom: "24px", maxWidth: "450px", marginLeft: "auto", marginRight: "auto" }}>
            Our legal team is available to answer any questions about our terms of service.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <a href="mailto:legal@verdana.com">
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
                e.currentTarget.style.background = colors.olive;
                e.currentTarget.style.color = colors.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = colors.white;
                e.currentTarget.style.color = colors.charcoal;
              }}>
                Email Legal Team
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

        {/* Acknowledgment */}
        <div style={{
          marginTop: "32px",
          padding: "20px",
          background: colors.ivory,
          borderRadius: "16px",
          textAlign: "center",
          border: `1px solid ${colors.cream}`
        }}>
          <p style={{ fontSize: ".75rem", color: colors.muted }}>
            By using our website, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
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

// Missing import for Tag icon
import { Tag } from "lucide-react";