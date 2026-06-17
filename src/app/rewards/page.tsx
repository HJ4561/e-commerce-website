// src/app/rewards/page.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Coins, Gift, Star, ShoppingBag, Users, Calendar, Sparkles, TrendingUp, Zap, Crown, Gem, ArrowRight, UserPlus, Clock } from "lucide-react";

export default function RewardsPage() {
  const [points, setPoints] = useState(1250);
  const [recentActivity, setRecentActivity] = useState([
    { action: "Order #ORD-2026-0001", points: 450, date: "2026-06-01", type: "earned" },
    { action: "Product Review - Samsung Galaxy A55", points: 50, date: "2026-05-28", type: "earned" },
    { action: "Welcome Bonus", points: 100, date: "2026-05-20", type: "earned" },
  ]);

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

  const tiers = [
    { name: "Bronze", min: 0, max: 999, color: "#cd7f32", icon: <Crown size={20} />, benefits: ["5% off all orders", "Birthday bonus", "Early access to sales"] },
    { name: "Silver", min: 1000, max: 2499, color: "#c0c0c0", icon: <Gem size={20} />, benefits: ["10% off all orders", "Free shipping on $50+", "Birthday bonus", "Early access to sales"] },
    { name: "Gold", min: 2500, max: 4999, color: "#ffd700", icon: <Star size={20} />, benefits: ["15% off all orders", "Free shipping on all orders", "Birthday bonus", "Early access to sales", "Exclusive gold events"] },
    { name: "Platinum", min: 5000, max: Infinity, color: "#e5e4e2", icon: <Crown size={20} />, benefits: ["20% off all orders", "Free express shipping", "Birthday bonus", "Early access to sales", "Exclusive platinum events", "Personal shopper"] },
  ];

  const currentTier = tiers.findLast(t => points >= t.min) || tiers[0];
  const nextTier = tiers.find(t => t.min > points);
  const pointsToNextTier = nextTier ? nextTier.min - points : 0;
  const progressPercent = nextTier ? (points / nextTier.min) * 100 : 100;

  const redeemOptions = [
    { points: 500, discount: "PKR 500", description: "$5 off any order" },
    { points: 1000, discount: "PKR 1,000", description: "$10 off any order" },
    { points: 2500, discount: "PKR 3,000", description: "$30 off + Free Shipping" },
    { points: 5000, discount: "PKR 7,000", description: "$70 off + Free Express Shipping" },
  ];

  const earnWays = [
    { icon: <UserPlus size={18} />, action: "Sign up", points: 100 },
    { icon: <ShoppingBag size={18} />, action: "Place an order", points: "10 points per PKR 100", note: "$1 = 10 points" },
    { icon: <Star size={18} />, action: "Write a review", points: 50 },
    { icon: <Users size={18} />, action: "Refer a friend", points: 500 },
    { icon: <Calendar size={18} />, action: "Birthday bonus", points: 200 },
    { icon: <Zap size={18} />, action: "Daily streak", points: 25 },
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
            }}>LOYALTY PROGRAM</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Earn & save</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Verdana <em style={{ color: colors.olive, fontStyle: "italic" }}>Rewards</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            Earn points on every purchase and unlock exclusive benefits
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Points Overview Card */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}dd 100%)`,
          borderRadius: "32px",
          padding: "40px",
          marginBottom: "48px",
          color: colors.white,
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: -50, right: -50, width: "200px", height: "200px", borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
          <div style={{ position: "absolute", bottom: -30, left: -30, width: "150px", height: "150px", borderRadius: "50%", background: "rgba(255,255,255,0.03)" }} />
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "30px", position: "relative", zIndex: 1 }}>
            <div style={{ textAlign: "center", flex: 1 }}>
              <div style={{
                width: "80px",
                height: "80px",
                borderRadius: "40px",
                background: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <Coins size={40} color={colors.gold} />
              </div>
              <div style={{ fontSize: "3rem", fontWeight: 700 }}>{points.toLocaleString()}</div>
              <div style={{ fontSize: ".85rem", opacity: 0.8 }}>Your Points Balance</div>
            </div>
            
            <div style={{ flex: 2 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
                <div style={{
                  padding: "4px 14px",
                  borderRadius: "20px",
                  background: `linear-gradient(135deg, ${currentTier.color}20 0%, ${currentTier.color}10 100%)`,
                  border: `1px solid ${currentTier.color}`,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}>
                  {currentTier.icon}
                  <span style={{ fontWeight: 600, color: currentTier.color }}>{currentTier.name} Tier</span>
                </div>
                <Sparkles size={16} color={colors.gold} />
              </div>
              
              {nextTier && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".75rem", marginBottom: "6px" }}>
                    <span>{pointsToNextTier} points to {nextTier.name}</span>
                    <span>{Math.round(progressPercent)}%</span>
                  </div>
                  <div style={{
                    height: "8px",
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "4px",
                    overflow: "hidden"
                  }}>
                    <div style={{
                      width: `${progressPercent}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${currentTier.color}, ${nextTier.color})`,
                      borderRadius: "4px",
                      transition: "width 0.5s ease"
                    }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* How to Earn Section */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <TrendingUp size={20} color={colors.olive} />
            </div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: colors.charcoal }}>How to Earn Points</h2>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px"
          }}>
            {earnWays.map((way, index) => (
              <div key={index} style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 20px",
                background: colors.white,
                borderRadius: "16px",
                border: `1px solid ${colors.cream}`,
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(4px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateX(0)"}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: `rgba(117,133,69,0.1)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: colors.olive
                  }}>
                    {way.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: colors.charcoal }}>{way.action}</div>
                    {way.note && <div style={{ fontSize: ".7rem", color: colors.muted }}>{way.note}</div>}
                  </div>
                </div>
                <div style={{ fontWeight: 700, color: colors.olive }}>+{way.points} pts</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Section */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: `rgba(196,164,90,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Clock size={20} color={colors.gold} />
            </div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: colors.charcoal }}>Recent Activity</h2>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            overflow: "hidden"
          }}>
            {recentActivity.map((activity, index) => (
              <div key={index} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                borderBottom: index < recentActivity.length - 1 ? `1px solid ${colors.cream}` : "none",
                transition: "background 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = colors.ivory}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                <div>
                  <div style={{ fontWeight: 500, color: colors.charcoal }}>{activity.action}</div>
                  <div style={{ fontSize: ".7rem", color: colors.muted }}>{activity.date}</div>
                </div>
                <div style={{ fontWeight: 700, color: colors.olive }}>+{activity.points} pts</div>
              </div>
            ))}
          </div>
        </div>

        {/* Redeem Section */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: `rgba(232,76,30,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Gift size={20} color={colors.terra} />
            </div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: colors.charcoal }}>Redeem Points</h2>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px"
          }}>
            {redeemOptions.map((option, index) => (
              <div key={index} style={{
                background: colors.white,
                borderRadius: "20px",
                border: `1px solid ${colors.cream}`,
                padding: "24px",
                textAlign: "center",
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden",
                opacity: points >= option.points ? 1 : 0.5
              }}
              onMouseEnter={(e) => {
                if (points >= option.points) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.08)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}>
                {points >= option.points && (
                  <div style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: colors.olive,
                    color: colors.white,
                    padding: "2px 8px",
                    borderRadius: "12px",
                    fontSize: ".65rem",
                    fontWeight: 600
                  }}>
                    Available
                  </div>
                )}
                <div style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "28px",
                  background: `rgba(117,133,69,0.1)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px"
                }}>
                  <Coins size={24} color={colors.olive} />
                </div>
                <div style={{ fontSize: "1.3rem", fontWeight: 700, color: colors.charcoal }}>{option.points} points</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.olive, marginTop: "8px" }}>{option.discount}</div>
                <div style={{ fontSize: ".7rem", color: colors.muted, marginTop: "4px" }}>{option.description}</div>
                <button
                  disabled={points < option.points}
                  style={{
                    marginTop: "16px",
                    padding: "8px 20px",
                    background: points >= option.points ? colors.olive : colors.muted,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    fontSize: ".8rem",
                    fontWeight: 600,
                    cursor: points >= option.points ? "pointer" : "not-allowed",
                    transition: "all 0.2s ease",
                    width: "100%"
                  }}
                  onMouseEnter={(e) => {
                    if (points >= option.points) e.currentTarget.style.background = colors.charcoal;
                  }}
                  onMouseLeave={(e) => {
                    if (points >= option.points) e.currentTarget.style.background = colors.olive;
                  }}
                >
                  Redeem
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tier Benefits Section */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Crown size={20} color={colors.olive} />
            </div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: colors.charcoal }}>Member Benefits</h2>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px"
          }}>
            {tiers.map((tier) => (
              <div key={tier.name} style={{
                background: currentTier.name === tier.name ? `linear-gradient(135deg, ${tier.color}10 0%, transparent 100%)` : colors.white,
                borderRadius: "20px",
                border: `2px solid ${currentTier.name === tier.name ? tier.color : colors.cream}`,
                padding: "24px",
                position: "relative",
                transition: "all 0.2s ease"
              }}>
                {currentTier.name === tier.name && (
                  <div style={{
                    position: "absolute",
                    top: "-10px",
                    right: "20px",
                    background: tier.color,
                    color: colors.white,
                    padding: "2px 12px",
                    borderRadius: "20px",
                    fontSize: ".7rem",
                    fontWeight: 600
                  }}>
                    Current Tier
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ color: tier.color }}>{tier.icon}</div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: tier.color }}>{tier.name}</h3>
                </div>
                <div style={{ fontSize: ".7rem", color: colors.muted, marginBottom: "12px" }}>
                  {tier.min.toLocaleString()} - {tier.max === Infinity ? "∞" : tier.max.toLocaleString()} points
                </div>
                <ul style={{ color: colors.muted, fontSize: ".75rem", lineHeight: 1.8, paddingLeft: "16px" }}>
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx}>✓ {benefit}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div style={{
          marginTop: "48px",
          background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
          borderRadius: "24px",
          padding: "32px",
          textAlign: "center",
          border: `1px solid ${colors.cream}`
        }}>
          <Sparkles size={32} color={colors.olive} style={{ marginBottom: "16px" }} />
          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: colors.charcoal, marginBottom: "8px" }}>Start Earning Rewards Today</h3>
          <p style={{ color: colors.muted, marginBottom: "20px", fontSize: ".85rem" }}>
            Every purchase brings you closer to exclusive benefits and discounts
          </p>
          <Link href="/products">
            <button style={{
              padding: "12px 32px",
              background: colors.olive,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              cursor: "pointer",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.charcoal;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = colors.olive;
              e.currentTarget.style.transform = "translateY(0)";
            }}>
              Shop Now <ArrowRight size={16} />
            </button>
          </Link>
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
      `}</style>
    </>
  );
}