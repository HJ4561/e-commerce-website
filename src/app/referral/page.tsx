// src/app/referral/page.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Copy, Check, Gift, Share2, Mail, Award, TrendingUp, UserPlus, ArrowRight, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

const Facebook = Share2;

// Fallback Twitter icon (inline SVG) because lucide-react may not export Twitter in some versions
const Twitter = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43.36a9.06 9.06 0 0 1-2.88 1.1A4.52 4.52 0 0 0 11.5 5.5c0 .35.04.69.11 1.02A12.94 12.94 0 0 1 3 4.1a4.5 4.5 0 0 0-.61 2.28c0 1.57.8 2.96 2.02 3.78A4.48 4.48 0 0 1 2.8 9.7v.06c0 2.2 1.57 4.03 3.65 4.45a4.5 4.5 0 0 1-2.04.08c.58 1.8 2.26 3.11 4.25 3.15A9.05 9.05 0 0 1 1 19.54 12.8 12.8 0 0 0 7.29 21c8.55 0 13.23-7.08 13.23-13.23v-.6A9.6 9.6 0 0 0 23 3z" fill="currentColor"/>
  </svg>
);

export default function ReferralPage () {
  const [copied, setCopied] = useState(false);
  const [referralLink, setReferralLink] = useState("");
  const [referralCount, setReferralCount] = useState(3);
  const [totalEarned, setTotalEarned] = useState(30);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);
    
    // Generate dynamic referral link based on user
    const userEmail = localStorage.getItem('user');
    let userId = 'DEMO123';
    if (userEmail) {
      try {
        const user = JSON.parse(userEmail);
        userId = user.id || 'DEMO123';
      } catch (e) {}
    }
    setReferralLink(`${window.location.origin}/?ref=${userId}`);
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      toast.success("Referral link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Failed to copy link");
    }
  };

  const shareOnTwitter = () => {
    const text = `Check out this amazing store! Use my referral link to get $10 off your first order: ${referralLink}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
  };

  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`, '_blank');
  };

  const shareByEmail = () => {
    const subject = "Join me on this amazing store!";
    const body = `Hi! I thought you might like this store. Use my referral link to get $10 off your first order: ${referralLink}`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (!isLoggedIn) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center" }}>
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "40px",
            background: `rgba(117,133,69,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px"
          }}>
            <Users size={40} color={colors.muted} />
          </div>
          <h2 style={{ fontSize: "1.5rem", color: colors.charcoal, marginBottom: "12px" }}>Please Login to Refer</h2>
          <p style={{ color: colors.muted, marginBottom: "24px" }}>You need to be logged in to access the referral program.</p>
          <Link href="/login">
            <button style={{
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              padding: "12px 32px",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
              Login to Continue
            </button>
          </Link>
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
            }}>REFERRAL PROGRAM</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Earn rewards</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Refer a <em style={{ color: colors.olive, fontStyle: "italic" }}>Friend</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            Invite your friends and earn rewards for every successful referral
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Stats Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "40px"
        }}>
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <UserPlus size={22} color={colors.olive} />
            </div>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.charcoal }}>{referralCount}</div>
            <div style={{ fontSize: ".75rem", color: colors.muted }}>Successful Referrals</div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: `rgba(196,164,90,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Award size={22} color={colors.gold} />
            </div>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.gold }}>${totalEarned}</div>
            <div style={{ fontSize: ".75rem", color: colors.muted }}>Total Earned</div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: `rgba(232,76,30,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <TrendingUp size={22} color={colors.terra} />
            </div>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.terra }}>${referralCount * 10}</div>
            <div style={{ fontSize: ".75rem", color: colors.muted }}>Potential Earnings</div>
          </div>
        </div>

        {/* Referral Link Card */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "40px",
          textAlign: "center"
        }}>
          <Sparkles size={32} color={colors.olive} style={{ marginBottom: "16px" }} />
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.3rem",
            color: colors.charcoal,
            marginBottom: "8px"
          }}>
            Your Personal Referral Link
          </h2>
          <p style={{ color: colors.muted, fontSize: ".8rem", marginBottom: "24px" }}>
            Share this link with your friends and earn rewards
          </p>
          
          <div style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            background: colors.white,
            borderRadius: "60px",
            padding: "6px 6px 6px 20px",
            border: `1px solid ${colors.cream}`,
            marginBottom: "24px"
          }}>
            <span style={{
              flex: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              fontSize: ".85rem",
              color: colors.charcoal
            }}>
              {referralLink}
            </span>
            <button
              onClick={copyLink}
              style={{
                background: colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "40px",
                padding: "10px 24px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontWeight: 600,
                fontSize: ".85rem",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
              onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy Link"}
            </button>
          </div>
          
          {/* Share Buttons */}
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={shareOnTwitter}
              style={{
                padding: "10px 20px",
                background: "#1DA1F2",
                color: "#fff",
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: ".8rem",
                transition: "all 0.2s ease"
              }}
            >
              <Twitter size={16} /> Twitter
            </button>
            <button
              onClick={shareOnFacebook}
              style={{
                padding: "10px 20px",
                background: "#4267B2",
                color: "#fff",
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: ".8rem",
                transition: "all 0.2s ease"
              }}
            >
              <Facebook size={16} /> Facebook
            </button>
            <button
              onClick={shareByEmail}
              style={{
                padding: "10px 20px",
                background: "#EA4335",
                color: "#fff",
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: ".8rem",
                transition: "all 0.2s ease"
              }}
            >
              <Mail size={16} /> Email
            </button>
          </div>
        </div>

        {/* How It Works Section */}
        <div style={{
          background: colors.white,
          borderRadius: "24px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "40px"
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.3rem",
            color: colors.charcoal,
            textAlign: "center",
            marginBottom: "28px"
          }}>
            How It Works
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px"
          }} className="steps-grid-responsive">
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "28px",
                background: `linear-gradient(135deg, ${colors.olive}20 0%, ${colors.olive}10 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.olive }}>1</span>
              </div>
              <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Share Your Link</h3>
              <p style={{ fontSize: ".75rem", color: colors.muted, lineHeight: 1.5 }}>Share your unique referral link with friends</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "28px",
                background: `linear-gradient(135deg, ${colors.gold}20 0%, ${colors.gold}10 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.gold }}>2</span>
              </div>
              <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Friend Signs Up</h3>
              <p style={{ fontSize: ".75rem", color: colors.muted, lineHeight: 1.5 }}>Your friend creates an account using your link</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "28px",
                background: `linear-gradient(135deg, ${colors.terra}20 0%, ${colors.terra}10 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px"
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.terra }}>3</span>
              </div>
              <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Earn Rewards</h3>
              <p style={{ fontSize: ".75rem", color: colors.muted, lineHeight: 1.5 }}>Get $10 credit when they make first purchase</p>
            </div>
          </div>
        </div>

        {/* Rewards Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginBottom: "40px"
        }} className="rewards-grid-responsive">
          <div style={{
            background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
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
              <Gift size={24} color={colors.olive} />
            </div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.charcoal }}>$10 Credit</h3>
            <p style={{ fontSize: ".75rem", color: colors.muted, marginTop: "8px" }}>You get $10 when they place their first order</p>
          </div>
          
          <div style={{
            background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{
              width: "56px",
              height: "56px",
              borderRadius: "28px",
              background: `rgba(196,164,90,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px"
            }}>
              <Gift size={24} color={colors.gold} />
            </div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.gold }}>$10 Discount</h3>
            <p style={{ fontSize: ".75rem", color: colors.muted, marginTop: "8px" }}>Friend gets $10 off their first order</p>
          </div>
          
          <div style={{
            background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            textAlign: "center",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
            <div style={{
              width: "56px",
              height: "56px",
              borderRadius: "28px",
              background: `rgba(232,76,30,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px"
            }}>
              <Award size={24} color={colors.terra} />
            </div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.terra }}>Unlimited</h3>
            <p style={{ fontSize: ".75rem", color: colors.muted, marginTop: "8px" }}>No limit on number of referrals</p>
          </div>
        </div>

        {/* Referral History */}
        <div style={{
          background: colors.white,
          borderRadius: "24px",
          border: `1px solid ${colors.cream}`,
          padding: "24px"
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.2rem",
            color: colors.charcoal,
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <Users size={18} color={colors.olive} />
            Recent Referrals
          </h2>
          {referralCount > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[1, 2, 3].slice(0, referralCount).map((i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px",
                  background: colors.ivory,
                  borderRadius: "12px",
                  flexWrap: "wrap",
                  gap: "8px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "16px",
                      background: `rgba(117,133,69,0.1)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <UserPlus size={14} color={colors.olive} />
                    </div>
                    <div>
                      <div style={{ fontSize: ".8rem", fontWeight: 500, color: colors.charcoal }}>friend_{i}@example.com</div>
                      <div style={{ fontSize: ".7rem", color: colors.muted }}>Joined {i} month{i > 1 ? 's' : ''} ago</div>
                    </div>
                  </div>
                  <div style={{ fontSize: ".8rem", fontWeight: 600, color: colors.olive }}>+$10 earned</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <p style={{ color: colors.muted }}>No referrals yet. Share your link to get started!</p>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div style={{
          marginTop: "40px",
          background: `linear-gradient(135deg, ${colors.charcoal} 0%, ${colors.charcoal}dd 100%)`,
          borderRadius: "24px",
          padding: "32px",
          textAlign: "center"
        }}>
          <h3 style={{ fontSize: "1.2rem", color: "#fff", marginBottom: "12px" }}>Ready to Start Earning?</h3>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "20px", fontSize: ".85rem" }}>
            Share your referral link today and start earning rewards!
          </p>
          <button
            onClick={copyLink}
            style={{
              background: colors.white,
              color: colors.charcoal,
              border: "none",
              borderRadius: "30px",
              padding: "10px 28px",
              cursor: "pointer",
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.olive;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = colors.white;
              e.currentTarget.style.color = colors.charcoal;
            }}
          >
            <Share2 size={16} /> Copy Your Link
          </button>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 700px) {
          .steps-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .rewards-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </>
  );
}