// src/app/coupons/page.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import adminAPI from "@/lib/api";
import { Ticket, Copy, Check, Tag, Calendar, DollarSign, Percent, ShoppingBag, Sparkles, Gift, ArrowRight, Clock, TrendingUp, Truck } from "lucide-react";
import toast from "react-hot-toast";

interface Coupon {
  id: number;
  code: string;
  type: "percent" | "fixed";
  value: number;
  min_order_amount: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  usage_count?: number;
}

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"active" | "expired">("active");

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

  useEffect(() => {
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    setLoading(true);
    try {
      // Support different adminAPI shapes by trying known locations for getDiscounts
      const apiCall = (adminAPI as any).discountAPI?.getDiscounts || (adminAPI as any).getDiscounts;
      const response = apiCall ? await apiCall({ is_active: true }) : [];
      const couponsData = response?.results || response || [];
      setCoupons(couponsData);
    } catch (error) {
      console.error('Error loading coupons:', error);
      // Fallback demo coupons
      setCoupons([
        { id: 1, code: "WELCOME10", type: "percent", value: 10, min_order_amount: 5000, start_date: new Date().toISOString(), end_date: new Date(Date.now() + 30*24*60*60*1000).toISOString(), is_active: true },
        { id: 2, code: "FLAT500", type: "fixed", value: 500, min_order_amount: 3000, start_date: new Date().toISOString(), end_date: new Date(Date.now() + 15*24*60*60*1000).toISOString(), is_active: true },
        { id: 3, code: "SUMMER20", type: "percent", value: 20, min_order_amount: 10000, start_date: new Date().toISOString(), end_date: new Date(Date.now() + 45*24*60*60*1000).toISOString(), is_active: true },
        { id: 4, code: "FREESHIP", type: "fixed", value: 0, min_order_amount: 4000, start_date: new Date(Date.now() - 60*24*60*60*1000).toISOString(), end_date: new Date(Date.now() - 10*24*60*60*1000).toISOString(), is_active: false },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      toast.success(`Coupon code "${code}" copied!`);
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      toast.error('Failed to copy code');
    }
  };

  const getDiscountText = (coupon: Coupon) => {
    if (coupon.type === 'percent') {
      return `${coupon.value}% OFF`;
    } else if (coupon.value === 0) {
      return 'Free Shipping';
    } else {
      return `PKR ${coupon.value.toLocaleString()} OFF`;
    }
  };

  const getDiscountIcon = (type: string, value: number) => {
    if (value === 0) return <Truck size={16} />;
    return type === 'percent' ? <Percent size={16} /> : <DollarSign size={16} />;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isExpired = (endDate: string) => {
    return new Date(endDate) < new Date();
  };

  const getDaysLeft = (endDate: string) => {
    const diff = new Date(endDate).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  const activeCoupons = coupons.filter(c => c.is_active && !isExpired(c.end_date));
  const expiredCoupons = coupons.filter(c => !c.is_active || isExpired(c.end_date));

  const displayCoupons = activeTab === "active" ? activeCoupons : expiredCoupons;

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "48px", height: "48px", border: "3px solid #e8f2e6", borderTopColor: colors.olive, borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        </div>
        <Footer />
      </>
    );
  }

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
            }}>SAVE MONEY</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Exclusive offers</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Discount <em style={{ color: colors.olive, fontStyle: "italic" }}>Coupons</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            Unlock exclusive savings with our handpicked coupon codes. 
            Shop smarter and save more on your favorite items.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Stats Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
          marginBottom: "48px"
        }}>
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "24px 20px",
            textAlign: "center",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 10px rgba(0,0,0,0.02)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.02)";
          }}>
            <div style={{
              width: "56px",
              height: "56px",
              background: `rgba(117,133,69,0.1)`,
              borderRadius: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Ticket size={24} color={colors.olive} />
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: colors.olive }}>{activeCoupons.length}</div>
            <div style={{ fontSize: ".8rem", color: colors.muted, marginTop: "4px" }}>Active Offers</div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "24px 20px",
            textAlign: "center",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 10px rgba(0,0,0,0.02)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.02)";
          }}>
            <div style={{
              width: "56px",
              height: "56px",
              background: `rgba(196,164,90,0.1)`,
              borderRadius: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <TrendingUp size={24} color={colors.gold} />
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: colors.gold }}>
              {activeCoupons.length > 0 
                ? `${Math.max(...activeCoupons.map(c => c.type === 'percent' ? c.value : Math.floor(c.value / 100)))}%`
                : '0%'}
            </div>
            <div style={{ fontSize: ".8rem", color: colors.muted, marginTop: "4px" }}>Max Savings</div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "24px 20px",
            textAlign: "center",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 10px rgba(0,0,0,0.02)"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.02)";
          }}>
            <div style={{
              width: "56px",
              height: "56px",
              background: `rgba(232,76,30,0.1)`,
              borderRadius: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Clock size={24} color={colors.terra} />
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: colors.terra }}>
              {activeCoupons.length > 0 
                ? `${Math.min(...activeCoupons.map(c => getDaysLeft(c.end_date)))}d`
                : '0d'}
            </div>
            <div style={{ fontSize: ".8rem", color: colors.muted, marginTop: "4px" }}>Days Left</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: "flex",
          gap: "16px",
          marginBottom: "32px",
          borderBottom: `2px solid ${colors.cream}`,
          paddingBottom: "12px"
        }}>
          <button
            onClick={() => setActiveTab("active")}
            style={{
              background: "transparent",
              border: "none",
              padding: "10px 24px",
              fontSize: ".9rem",
              fontWeight: activeTab === "active" ? 600 : 500,
              color: activeTab === "active" ? colors.olive : colors.muted,
              cursor: "pointer",
              borderBottom: activeTab === "active" ? `2px solid ${colors.olive}` : "none",
              marginBottom: "-14px",
              transition: "all 0.2s ease"
            }}
          >
            🎉 Active Coupons ({activeCoupons.length})
          </button>
          <button
            onClick={() => setActiveTab("expired")}
            style={{
              background: "transparent",
              border: "none",
              padding: "10px 24px",
              fontSize: ".9rem",
              fontWeight: activeTab === "expired" ? 600 : 500,
              color: activeTab === "expired" ? colors.olive : colors.muted,
              cursor: "pointer",
              borderBottom: activeTab === "expired" ? `2px solid ${colors.olive}` : "none",
              marginBottom: "-14px",
              transition: "all 0.2s ease"
            }}
          >
            ⏰ Expired ({expiredCoupons.length})
          </button>
        </div>

        {/* Coupons List */}
        {displayCoupons.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "60px 20px",
            background: colors.white,
            borderRadius: "28px",
            border: `1px solid ${colors.cream}`
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "40px",
              background: `rgba(117,133,69,0.08)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px"
            }}>
              <Ticket size={40} color={colors.muted} />
            </div>
            <h3 style={{ fontSize: "1.2rem", color: colors.charcoal, marginBottom: "8px" }}>
              {activeTab === "active" ? "No Active Coupons" : "No Expired Coupons"}
            </h3>
            <p style={{ color: colors.muted, fontSize: ".85rem", maxWidth: "300px", margin: "0 auto" }}>
              {activeTab === "active" 
                ? "Check back later for new offers and discounts"
                : "You haven't used any coupons yet"}
            </p>
            {activeTab === "active" && (
              <Link href="/products">
                <button style={{
                  marginTop: "24px",
                  padding: "10px 28px",
                  background: colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  cursor: "pointer",
                  fontSize: ".85rem",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                  Browse Products
                </button>
              </Link>
            )}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {displayCoupons.map((coupon, index) => {
              const daysLeft = getDaysLeft(coupon.end_date);
              const isExpiredCoupon = activeTab === "expired" || daysLeft < 0;
              
              return (
                <div
                  key={coupon.id}
                  style={{
                    background: colors.white,
                    borderRadius: "24px",
                    border: `1px solid ${colors.cream}`,
                    padding: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "20px",
                    transition: "all 0.3s ease",
                    animation: `fadeUp 0.4s ${index * 80}ms ease forwards`,
                    opacity: 0,
                    position: "relative",
                    overflow: "hidden",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.02)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 12px 35px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.02)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {/* Decorative element */}
                  <div style={{
                    position: "absolute",
                    top: -30,
                    right: -30,
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${isExpiredCoupon ? 'rgba(138,144,148,0.05)' : 'rgba(117,133,69,0.06)'}, transparent)`,
                    pointerEvents: "none"
                  }} />
                  
                  {/* Coupon Badge - "Limited Time" for active coupons with few days left */}
                  {!isExpiredCoupon && daysLeft <= 7 && daysLeft > 0 && (
                    <div style={{
                      position: "absolute",
                      top: "16px",
                      right: "16px",
                      background: colors.terra,
                      color: colors.white,
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: ".65rem",
                      fontWeight: 600,
                      zIndex: 1
                    }}>
                      🔥 Limited Time
                    </div>
                  )}
                  
                  {/* Left side - Coupon Info */}
                  <div style={{ flex: 1, minWidth: "220px" }}>
                    <div style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: `rgba(117,133,69,0.1)`,
                      padding: "4px 12px",
                      borderRadius: "20px",
                      marginBottom: "12px"
                    }}>
                      {getDiscountIcon(coupon.type, coupon.value)}
                      <span style={{ fontSize: ".7rem", fontWeight: 600, color: colors.olive }}>
                        {coupon.type === 'percent' ? 'Percentage Discount' : coupon.value === 0 ? 'Free Shipping' : 'Fixed Amount'}
                      </span>
                    </div>
                    
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                      marginBottom: "12px"
                    }}>
                      <span style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.6rem",
                        fontWeight: 700,
                        color: isExpiredCoupon ? colors.muted : colors.charcoal,
                        letterSpacing: "1px"
                      }}>
                        {coupon.code}
                      </span>
                      <span style={{
                        background: isExpiredCoupon ? colors.muted : colors.olive,
                        color: colors.white,
                        padding: "5px 14px",
                        borderRadius: "25px",
                        fontSize: ".8rem",
                        fontWeight: 600
                      }}>
                        {getDiscountText(coupon)}
                      </span>
                    </div>
                    
                    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <ShoppingBag size={13} color={colors.muted} />
                        <span style={{ fontSize: ".75rem", color: colors.muted }}>
                          Min. spend PKR {coupon.min_order_amount.toLocaleString()}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Calendar size={13} color={colors.muted} />
                        <span style={{ fontSize: ".75rem", color: colors.muted }}>
                          {isExpiredCoupon ? `Expired on ${formatDate(coupon.end_date)}` : `Valid until ${formatDate(coupon.end_date)}`}
                        </span>
                      </div>
                      {!isExpiredCoupon && daysLeft > 0 && daysLeft <= 14 && (
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Clock size={13} color={colors.terra} />
                          <span style={{ fontSize: ".75rem", color: colors.terra, fontWeight: 500 }}>
                            {daysLeft} days left
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Right side - Action Button */}
                  <div>
                    {!isExpiredCoupon ? (
                      <button
                        onClick={() => copyCode(coupon.code)}
                        style={{
                          background: colors.charcoal,
                          color: "#fff",
                          border: "none",
                          borderRadius: "50px",
                          padding: "12px 28px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontWeight: 600,
                          fontSize: ".85rem",
                          transition: "all 0.2s ease"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                        onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
                      >
                        {copied === coupon.code ? (
                          <>
                            <Check size={16} /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy size={16} /> Copy Code
                          </>
                        )}
                      </button>
                    ) : (
                      <span style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        color: colors.muted,
                        fontSize: ".8rem"
                      }}>
                        <Gift size={16} /> Expired
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* How to Use Section */}
        <div style={{
          marginTop: "60px",
          background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
          borderRadius: "32px",
          padding: "48px 32px",
          position: "relative",
          overflow: "hidden",
          border: `1px solid ${colors.cream}`
        }}>
          {/* Decorative Background Elements */}
          <div style={{
            position: "absolute",
            top: -50,
            right: -50,
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(117,133,69,0.08) 0%, transparent 70%)`,
            pointerEvents: "none"
          }} />
          <div style={{
            position: "absolute",
            bottom: -30,
            left: -30,
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(196,164,90,0.06) 0%, transparent 70%)`,
            pointerEvents: "none"
          }} />
          
          {/* Section Header */}
          <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: `rgba(117,133,69,0.1)`,
              padding: "6px 16px",
              borderRadius: "50px",
              marginBottom: "16px"
            }}>
              <Sparkles size={16} color={colors.olive} />
              <span style={{ fontSize: ".7rem", fontWeight: 600, color: colors.olive, letterSpacing: "1px" }}>
                EASY STEPS
              </span>
            </div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.6rem",
              color: colors.charcoal,
              marginBottom: "12px"
            }}>
              How to Use <span style={{ color: colors.olive }}>Coupons</span>
            </h3>
            <p style={{ color: colors.muted, fontSize: ".85rem", maxWidth: "450px", margin: "0 auto 40px auto" }}>
              Follow these simple steps to save on your next purchase
            </p>
          </div>
          
          {/* Steps Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            position: "relative",
            zIndex: 1
          }} className="steps-grid-responsive">
            
            {/* Step 1 */}
            <div style={{
              textAlign: "center",
              padding: "24px 16px",
              background: colors.white,
              borderRadius: "24px",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
              border: `1px solid ${colors.cream}`,
              position: "relative"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.03)";
            }}>
              <div style={{
                width: "56px",
                height: "56px",
                background: `linear-gradient(135deg, ${colors.olive} 0%, ${colors.olive}80 100%)`,
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                boxShadow: "0 8px 20px rgba(117,133,69,0.25)"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.white }}>1</span>
              </div>
              
              <div style={{
                width: "48px",
                height: "48px",
                background: `rgba(117,133,69,0.08)`,
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <Copy size={22} color={colors.olive} />
              </div>
              
              <h4 style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: colors.charcoal,
                marginBottom: "8px"
              }}>
                Copy Coupon Code
              </h4>
              <p style={{
                fontSize: ".75rem",
                color: colors.muted,
                lineHeight: 1.5,
                marginBottom: "16px"
              }}>
                Click copy on any active coupon
              </p>
              
              <div style={{
                width: "40px",
                height: "2px",
                background: `linear-gradient(90deg, ${colors.olive}, transparent)`,
                margin: "0 auto"
              }} />
            </div>
            
            {/* Step 2 */}
            <div style={{
              textAlign: "center",
              padding: "24px 16px",
              background: colors.white,
              borderRadius: "24px",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
              border: `1px solid ${colors.cream}`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.03)";
            }}>
              <div style={{
                width: "56px",
                height: "56px",
                background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}80 100%)`,
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                boxShadow: "0 8px 20px rgba(56,67,71,0.25)"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.white }}>2</span>
              </div>
              
              <div style={{
                width: "48px",
                height: "48px",
                background: `rgba(56,67,71,0.08)`,
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <ShoppingBag size={22} color={colors.charcoal} />
              </div>
              
              <h4 style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: colors.charcoal,
                marginBottom: "8px"
              }}>
                Add Items to Cart
              </h4>
              <p style={{
                fontSize: ".75rem",
                color: colors.muted,
                lineHeight: 1.5,
                marginBottom: "16px"
              }}>
                Shop and add products to your cart
              </p>
              
              <div style={{
                width: "40px",
                height: "2px",
                background: `linear-gradient(90deg, ${colors.charcoal}, transparent)`,
                margin: "0 auto"
              }} />
            </div>
            
            {/* Step 3 */}
            <div style={{
              textAlign: "center",
              padding: "24px 16px",
              background: colors.white,
              borderRadius: "24px",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
              border: `1px solid ${colors.cream}`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.03)";
            }}>
              <div style={{
                width: "56px",
                height: "56px",
                background: `linear-gradient(135deg, ${colors.gold} 0%, ${colors.gold}80 100%)`,
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                boxShadow: "0 8px 20px rgba(196,164,90,0.25)"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.white }}>3</span>
              </div>
              
              <div style={{
                width: "48px",
                height: "48px",
                background: `rgba(196,164,90,0.08)`,
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <Tag size={22} color={colors.gold} />
              </div>
              
              <h4 style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: colors.charcoal,
                marginBottom: "8px"
              }}>
                Apply at Checkout
              </h4>
              <p style={{
                fontSize: ".75rem",
                color: colors.muted,
                lineHeight: 1.5,
                marginBottom: "16px"
              }}>
                Paste code in the coupon field
              </p>
              
              <div style={{
                width: "40px",
                height: "2px",
                background: `linear-gradient(90deg, ${colors.gold}, transparent)`,
                margin: "0 auto"
              }} />
            </div>
            
            {/* Step 4 */}
            <div style={{
              textAlign: "center",
              padding: "24px 16px",
              background: colors.white,
              borderRadius: "24px",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
              border: `1px solid ${colors.cream}`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.03)";
            }}>
              <div style={{
                width: "56px",
                height: "56px",
                background: `linear-gradient(135deg, ${colors.terra} 0%, ${colors.terra}80 100%)`,
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                boxShadow: "0 8px 20px rgba(232,76,30,0.25)"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.white }}>4</span>
              </div>
              
              <div style={{
                width: "48px",
                height: "48px",
                background: `rgba(232,76,30,0.08)`,
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <Check size={22} color={colors.terra} />
              </div>
              
              <h4 style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: colors.charcoal,
                marginBottom: "8px"
              }}>
                Enjoy Savings!
              </h4>
              <p style={{
                fontSize: ".75rem",
                color: colors.muted,
                lineHeight: 1.5,
                marginBottom: "16px"
              }}>
                Discount applied to your order
              </p>
              
              <div style={{
                width: "40px",
                height: "2px",
                background: `linear-gradient(90deg, ${colors.terra}, transparent)`,
                margin: "0 auto"
              }} />
            </div>
          </div>
          
          {/* CTA Button */}
          <div style={{ textAlign: "center", marginTop: "40px", position: "relative", zIndex: 1 }}>
            <Link href="/products">
              <button style={{
                padding: "14px 40px",
                background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.olive} 100%)`,
                color: colors.white,
                border: "none",
                borderRadius: "50px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: ".9rem",
                fontWeight: 600,
                transition: "all 0.3s ease",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
              }}>
                Start Shopping Now <ArrowRight size={16} />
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
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .steps-grid-responsive {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 16px !important;
          }
        }
        @media (max-width: 600px) {
          .steps-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}