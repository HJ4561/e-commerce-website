// src/app/shipping/page.tsx
"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Truck, Globe, Clock, Package, MapPin, CreditCard, Shield, Mail, Phone, CheckCircle, ArrowRight, Info } from "lucide-react";

export default function ShippingPage() {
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

  const shippingMethods = [
    { name: "Standard Shipping", price: "PKR 299", time: "3-7 business days", icon: <Package size={20} />, description: "Best value for everyday items" },
    { name: "Express Shipping", price: "PKR 599", time: "1-3 business days", icon: <Truck size={20} />, description: "Faster delivery for urgent orders" },
    { name: "Priority Shipping", price: "PKR 999", time: "Next business day", icon: <Clock size={20} />, description: "Same-day processing & fastest delivery" },
  ];

  const internationalZones = [
    { zone: "Zone 1: SAARC Countries", price: "PKR 1,500", time: "7-10 business days" },
    { zone: "Zone 2: Middle East", price: "PKR 2,000", time: "10-14 business days" },
    { zone: "Zone 3: Europe & UK", price: "PKR 2,500", time: "10-14 business days" },
    { zone: "Zone 4: North America", price: "PKR 3,000", time: "12-16 business days" },
    { zone: "Zone 5: Rest of World", price: "PKR 3,500", time: "14-20 business days" },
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
            }}>DELIVERY INFO</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Fast & reliable shipping</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Shipping <em style={{ color: colors.olive, fontStyle: "italic" }}>Information</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            Learn about our shipping options, delivery times, and international policies
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Shipping Features Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "24px",
          marginBottom: "60px"
        }} className="features-grid-responsive">
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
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
              <Truck size={26} />
            </div>
            <h3 style={{ fontWeight: 700, color: colors.charcoal, marginBottom: "8px" }}>Free Shipping</h3>
            <p style={{ fontSize: ".8rem", color: colors.muted }}>On all domestic orders over PKR 5,000</p>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{
              width: "56px",
              height: "56px",
              borderRadius: "28px",
              background: `rgba(196,164,90,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              color: colors.gold
            }}>
              <Clock size={26} />
            </div>
            <h3 style={{ fontWeight: 700, color: colors.charcoal, marginBottom: "8px" }}>Fast Processing</h3>
            <p style={{ fontSize: ".8rem", color: colors.muted }}>Orders ship within 1-2 business days</p>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{
              width: "56px",
              height: "56px",
              borderRadius: "28px",
              background: `rgba(232,76,30,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              color: colors.terra
            }}>
              <Package size={26} />
            </div>
            <h3 style={{ fontWeight: 700, color: colors.charcoal, marginBottom: "8px" }}>Track Your Order</h3>
            <p style={{ fontSize: ".8rem", color: colors.muted }}>Real-time tracking updates via email</p>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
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
              <Globe size={26} />
            </div>
            <h3 style={{ fontWeight: 700, color: colors.charcoal, marginBottom: "8px" }}>International Shipping</h3>
            <p style={{ fontSize: ".8rem", color: colors.muted }}>Available to over 100 countries</p>
          </div>
        </div>

        {/* Domestic Shipping Section */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "40px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <div style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Truck size={22} color={colors.olive} />
            </div>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: colors.charcoal }}>Domestic Shipping (Pakistan)</h2>
          </div>
          
          <div style={{ display: "grid", gap: "16px", marginBottom: "24px" }}>
            {shippingMethods.map((method, index) => (
              <div key={index} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                background: colors.ivory,
                borderRadius: "16px",
                flexWrap: "wrap",
                gap: "12px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: colors.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: colors.olive
                  }}>
                    {method.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: colors.charcoal }}>{method.name}</div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>{method.description}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, color: colors.olive }}>{method.price}</div>
                  <div style={{ fontSize: ".7rem", color: colors.muted }}>{method.time}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{
            padding: "16px",
            background: `rgba(117,133,69,0.05)`,
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap"
          }}>
            <CheckCircle size={18} color={colors.olive} />
            <span style={{ fontSize: ".85rem", color: colors.charcoal }}>
              <strong>Free Shipping</strong> on all orders over PKR 5,000
            </span>
          </div>
        </div>

        {/* International Shipping Section */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "40px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <div style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: `rgba(196,164,90,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Globe size={22} color={colors.gold} />
            </div>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: colors.charcoal }}>International Shipping</h2>
          </div>
          
          <div style={{ overflowX: "auto", marginBottom: "24px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: colors.ivory }}>
                  <th style={{ padding: "12px 16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Shipping Zone</th>
                  <th style={{ padding: "12px 16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Delivery Time</th>
                  <th style={{ padding: "12px 16px", textAlign: "right", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Standard Shipping</th>
                  <th style={{ padding: "12px 16px", textAlign: "right", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Express Shipping</th>
                </tr>
              </thead>
              <tbody>
                {internationalZones.map((zone, index) => (
                  <tr key={index} style={{ borderBottom: `1px solid ${colors.cream}` }}>
                    <td style={{ padding: "12px 16px", fontSize: ".85rem", color: colors.charcoal }}>{zone.zone}</td>
                    <td style={{ padding: "12px 16px", fontSize: ".85rem", color: colors.muted }}>{zone.time}</td>
                    <td style={{ padding: "12px 16px", textAlign: "right", fontSize: ".85rem", fontWeight: 600, color: colors.olive }}>{zone.price}</td>
                    <td style={{ padding: "12px 16px", textAlign: "right", fontSize: ".85rem", fontWeight: 600, color: colors.gold }}>PKR {(parseInt(zone.price.replace(/,/g, '')) + 1000).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div style={{
            padding: "16px",
            background: `rgba(232,76,30,0.05)`,
            borderRadius: "12px",
            borderLeft: `3px solid ${colors.terra}`
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <Info size={16} color={colors.terra} />
              <span style={{ fontSize: ".8rem", fontWeight: 600, color: colors.terra }}>Customs & Duties</span>
            </div>
            <p style={{ fontSize: ".75rem", color: colors.muted }}>
              International orders may be subject to customs duties and taxes, which are the responsibility of the customer. These charges vary by country and are not included in the shipping cost.
            </p>
          </div>
        </div>

        {/* Order Processing Section */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "32px",
          marginBottom: "40px"
        }} className="processing-grid-responsive">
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
                borderRadius: "10px",
                background: `rgba(117,133,69,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Clock size={20} color={colors.olive} />
              </div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.charcoal }}>Order Processing</h3>
            </div>
            <p style={{ color: colors.muted, lineHeight: 1.7, marginBottom: "16px" }}>
              Orders are processed Monday through Friday, excluding holidays. You will receive a confirmation email with tracking information once your order ships.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "16px", borderTop: `1px solid ${colors.cream}` }}>
              <Clock size={16} color={colors.olive} />
              <span style={{ fontSize: ".8rem", color: colors.charcoal }}>Cut-off time: 2:00 PM PST</span>
            </div>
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
                borderRadius: "10px",
                background: `rgba(196,164,90,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Package size={20} color={colors.gold} />
              </div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.charcoal }}>Tracking Your Order</h3>
            </div>
            <p style={{ color: colors.muted, lineHeight: 1.7, marginBottom: "16px" }}>
              Once your order ships, you'll receive a tracking number via email. You can also track your order from your account dashboard.
            </p>
            <Link href="/order-tracking" style={{ textDecoration: "none" }}>
              <button style={{
                padding: "8px 20px",
                background: "transparent",
                border: `1px solid ${colors.olive}`,
                borderRadius: "30px",
                color: colors.olive,
                fontSize: ".8rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = colors.olive;
                e.currentTarget.style.color = colors.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = colors.olive;
              }}>
                Track Your Order <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        </div>

        {/* Shipping Policy FAQ */}
        <div style={{
          background: colors.ivory,
          borderRadius: "24px",
          padding: "28px",
          marginBottom: "40px"
        }}>
          <h3 style={{ fontWeight: 700, color: colors.charcoal, marginBottom: "16px" }}>Frequently Asked Questions</h3>
          <div style={{ display: "grid", gap: "20px" }}>
            <div>
              <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>❓ How can I get free shipping?</div>
              <p style={{ fontSize: ".8rem", color: colors.muted }}>Free standard shipping is available on all domestic orders over PKR 5,000. No promo code needed.</p>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>❓ What happens if my package is delayed?</div>
              <p style={{ fontSize: ".8rem", color: colors.muted }}>If your package is delayed beyond the estimated delivery time, please contact our support team and we'll investigate immediately.</p>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>❓ Do you ship to PO boxes?</div>
              <p style={{ fontSize: ".8rem", color: colors.muted }}>Yes, we ship to PO boxes for domestic orders. International orders require a physical address.</p>
            </div>
          </div>
        </div>

        {/* Contact Support Section */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}dd 100%)`,
          borderRadius: "28px",
          padding: "40px",
          textAlign: "center",
          color: colors.white
        }}>
          <Mail size={32} color={colors.gold} style={{ marginBottom: "16px" }} />
          <h3 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>Questions about your shipment?</h3>
          <p style={{ opacity: 0.8, marginBottom: "24px", fontSize: ".85rem" }}>
            Our shipping support team is available to assist you with tracking or delivery issues.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            <a href="mailto:shipping@verdana.com" style={{ textDecoration: "none" }}>
              <button style={{
                padding: "10px 28px",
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
                <Mail size={16} /> shipping@verdana.com
              </button>
            </a>
            <Link href="/contact" style={{ textDecoration: "none" }}>
              <button style={{
                padding: "10px 28px",
                background: "transparent",
                color: colors.white,
                border: `1.5px solid ${colors.white}`,
                borderRadius: "50px",
                cursor: "pointer",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                <Phone size={16} /> Contact Support
              </button>
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @media (max-width: 900px) {
          .features-grid-responsive {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 16px !important;
          }
          .processing-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .features-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}