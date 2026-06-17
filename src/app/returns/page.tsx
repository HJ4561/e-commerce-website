// src/app/returns/page.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { RefreshCcw, Truck, Shield, Clock, Package, CheckCircle, ArrowRight, Mail, Phone, MessageCircle, AlertCircle, Info } from "lucide-react";

export default function ReturnsPage() {
  const [email, setEmail] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  const returnFaqs = [
    { q: "How do I initiate a return?", a: "Contact our support team at returns@verdana.com with your order number and reason for return. We'll provide a prepaid shipping label and instructions. You can also request a return directly from your account dashboard." },
    { q: "What is your return window?", a: "You have 30 days from the date of delivery to initiate a return. Items must be unused, in original packaging, and with all tags attached. Returns after 30 days will not be accepted." },
    { q: "Do you cover return shipping?", a: "Yes, we provide free return shipping for domestic orders. International customers are responsible for return shipping costs. The cost will be deducted from your refund amount." },
    { q: "How long do refunds take?", a: "Once we receive your return, please allow 5-7 business days for processing. Refunds will be issued to your original payment method. You'll receive an email confirmation once processed." },
    { q: "Can I exchange an item?", a: "Yes, we offer exchanges for size or color variations. Contact our support team to initiate an exchange. You'll receive a prepaid shipping label for the return, and we'll ship the exchange item once we receive the original." },
    { q: "What items are non-returnable?", a: "Custom or personalized items, final sale items, gift cards, and intimate goods (for hygiene reasons) cannot be returned. Please check the product page for specific return eligibility." },
  ];

  const benefits = [
    { icon: <RefreshCcw size={28} />, title: "30-Day Returns", description: "Full refund on unused items" },
    { icon: <Truck size={28} />, title: "Free Return Shipping", description: "Domestic orders only" },
    { icon: <Shield size={28} />, title: "No Restocking Fee", description: "100% money back guarantee" },
    { icon: <Clock size={28} />, title: "Quick Processing", description: "5-7 business days" },
  ];

  const steps = [
    { icon: <Mail size={24} />, title: "Contact Support", description: "Email us with your order number" },
    { icon: <Package size={24} />, title: "Get Label", description: "Receive prepaid shipping label" },
    { icon: <Truck size={24} />, title: "Ship Package", description: "Drop off at any shipping location" },
    { icon: <CheckCircle size={24} />, title: "Receive Refund", description: "Money back within 5-7 days" },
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
            }}>RETURN POLICY</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Hassle-free returns</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Return & <em style={{ color: colors.olive, fontStyle: "italic" }}>Refund</em> Policy
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            We want you to love your purchase. If something isn't right, we're here to help.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Benefits Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "24px",
          marginBottom: "60px"
        }}>
          {benefits.map((benefit, index) => (
            <div key={index} style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "28px 20px",
              textAlign: "center",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "28px",
                background: `rgba(117,133,69,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                color: colors.olive
              }}>
                {benefit.icon}
              </div>
              <h3 style={{ fontWeight: 700, color: colors.charcoal, marginBottom: "8px" }}>{benefit.title}</h3>
              <p style={{ fontSize: ".8rem", color: colors.muted }}>{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Return Process Section */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
          borderRadius: "28px",
          padding: "40px",
          marginBottom: "60px",
          textAlign: "center"
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.6rem",
            color: colors.charcoal,
            marginBottom: "12px"
          }}>
            How to Return an Item
          </h2>
          <p style={{ color: colors.muted, marginBottom: "32px" }}>
            Follow these simple steps to return your item
          </p>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "24px",
            position: "relative"
          }} className="steps-grid-responsive">
            {steps.map((step, index) => (
              <div key={index} style={{ textAlign: "center", position: "relative" }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "32px",
                  background: colors.white,
                  border: `2px solid ${colors.olive}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  color: colors.olive,
                  position: "relative",
                  zIndex: 1
                }}>
                  {step.icon}
                </div>
                {index < steps.length - 1 && (
                  <div style={{
                    position: "absolute",
                    top: "32px",
                    right: "-12px",
                    width: "24px",
                    height: "2px",
                    background: colors.cream
                  }} className="step-arrow" />
                )}
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px", fontSize: ".9rem" }}>{step.title}</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Return Guidelines */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "32px",
          marginBottom: "60px"
        }} className="guidelines-grid-responsive">
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "28px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                background: `rgba(117,133,69,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <AlertCircle size={20} color={colors.olive} />
              </div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: colors.charcoal }}>Return Guidelines</h2>
            </div>
            <ul style={{ color: colors.muted, lineHeight: 1.8, paddingLeft: "20px" }}>
              <li>✓ Items must be unused and in original condition</li>
              <li>✓ Original packaging and tags must be intact</li>
              <li>✓ Returns must be initiated within 30 days of delivery</li>
              <li>✓ Custom or personalized items cannot be returned</li>
              <li>✓ Sale items are final sale unless damaged</li>
              <li>✓ Proof of purchase is required for all returns</li>
            </ul>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "28px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                background: `rgba(196,164,90,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Package size={20} color={colors.gold} />
              </div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: colors.charcoal }}>How to Return</h2>
            </div>
            <ol style={{ color: colors.muted, lineHeight: 1.8, paddingLeft: "20px" }}>
              <li>Contact returns@verdana.com with your order number</li>
              <li>Print the prepaid shipping label we send you</li>
              <li>Package your item securely in original packaging</li>
              <li>Drop off at any authorized shipping location</li>
              <li>Keep the tracking receipt for your records</li>
              <li>Receive confirmation and refund within 5-7 days</li>
            </ol>
          </div>
        </div>

        {/* Start a Return CTA */}
<div style={{
  background: `linear-gradient(135deg, ${colors.olive}10 0%, ${colors.olive}05 100%)`,
  borderRadius: "28px",
  border: `1px solid ${colors.cream}`,
  padding: "40px",
  marginBottom: "60px",
  textAlign: "center"
}}>
  <h2 style={{
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.5rem",
    color: colors.charcoal,
    marginBottom: "12px"
  }}>
    Start a Return
  </h2>
  <p style={{ color: colors.muted, marginBottom: "24px" }}>
    Ready to return an item? Let us help you get started.
  </p>
  <div style={{ display: "flex", gap: "16px", maxWidth: "500px", margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
    <input
      type="email"
      placeholder="Enter your order email address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      style={{
        flex: 1,
        minWidth: "220px",
        padding: "14px 20px",
        borderRadius: "50px",
        border: `1.5px solid ${colors.cream}`,
        outline: "none",
        fontSize: ".9rem",
        transition: "all 0.2s ease",
        background: colors.white
      }}
      onFocus={(e) => e.target.style.borderColor = colors.olive}
      onBlur={(e) => e.target.style.borderColor = colors.cream}
    />
    <Link 
      href="/account/returns" 
      style={{ textDecoration: "none" }}
    >
      <button
        style={{
          background: colors.olive,
          color: colors.white,
          border: "none",
          borderRadius: "50px",
          padding: "14px 32px",
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          transition: "all 0.2s ease"
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = colors.charcoal}
        onMouseLeave={(e) => e.currentTarget.style.background = colors.olive}
      >
        Find Order <ArrowRight size={16} />
      </button>
    </Link>
  </div>
  <p style={{ fontSize: ".75rem", color: colors.muted, marginTop: "16px" }}>
    Or contact us directly at <a href="mailto:returns@verdana.com" style={{ color: colors.olive, textDecoration: "none" }}>returns@verdana.com</a>
  </p>
</div>

        {/* FAQ Section */}
        <div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            color: colors.charcoal,
            textAlign: "center",
            marginBottom: "32px"
          }}>
            Frequently Asked Questions
          </h2>
          
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            {returnFaqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} style={{
                  marginBottom: "16px",
                  borderRadius: "20px",
                  background: colors.white,
                  border: `1px solid ${isOpen ? colors.olive : colors.cream}`,
                  overflow: "hidden",
                  transition: "all 0.3s ease"
                }}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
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
                      transition: "all 0.2s ease"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "16px",
                        background: `rgba(117,133,69,0.1)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <Info size={14} color={colors.olive} />
                      </div>
                      <span style={{ fontWeight: 600, color: colors.charcoal }}>{faq.q}</span>
                    </div>
                    <span style={{ fontSize: "1.2rem", color: colors.muted }}>{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div style={{
                      padding: "0 24px 20px 68px",
                      borderTop: `1px solid ${colors.cream}`,
                      animation: "slideDown 0.3s ease"
                    }}>
                      <p style={{ color: colors.muted, lineHeight: 1.7, fontSize: ".85rem" }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Support Section */}
        <div style={{
          marginTop: "60px",
          background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}dd 100%)`,
          borderRadius: "28px",
          padding: "48px 32px",
          textAlign: "center",
          color: colors.white
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            marginBottom: "12px"
          }}>
            Still Need Help?
          </h2>
          <p style={{ opacity: 0.8, marginBottom: "32px", maxWidth: "500px", marginLeft: "auto", marginRight: "auto" }}>
            Our customer support team is available to answer any questions about returns and refunds.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            <Link href="/contact">
              <button style={{
                padding: "12px 28px",
                background: colors.white,
                color: colors.charcoal,
                border: "none",
                borderRadius: "50px",
                cursor: "pointer",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "8px",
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
                Contact Support <ArrowRight size={16} />
              </button>
            </Link>
            <a href="mailto:returns@verdana.com">
              <button style={{
                padding: "12px 28px",
                background: "transparent",
                color: colors.white,
                border: `1.5px solid ${colors.white}`,
                borderRadius: "50px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                <Mail size={16} /> Email Support
              </button>
            </a>
          </div>
        </div>
      </div>
      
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
        @media (max-width: 900px) {
          .steps-grid-responsive {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 32px !important;
          }
          .step-arrow {
            display: none !important;
          }
          .guidelines-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 500px) {
          .steps-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}