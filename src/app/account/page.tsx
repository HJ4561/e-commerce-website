// src/app/account/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { authAPI, orderAPI, wishlistAPI, Order, UserProfile, WishlistResponse } from '@/lib/api';
import { User, Package, Heart, LogOut, ShoppingBag, Bell, Truck, MessageSquare, Settings, CreditCard, MapPin, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AccountPage() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Color constants matching the products page
  const colors = {
    olive: '#758545',
    charcoal: '#384347',
    cream: '#f8ecde',
    ivory: '#f7f5e8',
    muted: '#8a9094',
    terra: '#e84c1e',
    white: '#ffffff',
    gold: '#c4a45a',
    black: '#1a1a1a',
  };

  useEffect(() => {
    loadAccountData();
  }, []);

  const loadAccountData = async () => {
    setLoading(true);
    try {
      const profileResponse = await authAPI.getProfile();
      setProfile(profileResponse.user);

      const ordersResponse = await orderAPI.getMyOrders({ page: 1 });
      setRecentOrders(ordersResponse.results?.slice(0, 5) || []);

      const wishlistResponse = await wishlistAPI.getWishlist() as WishlistResponse;
      setWishlistCount(wishlistResponse.wishlist?.items?.length || 0);
    } catch (error) {
      console.error('Error loading account data:', error);
      toast.error('Failed to load account data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    const colorsMap: Record<string, string> = {
      pending: '#fef3c7',
      confirmed: '#dbeafe',
      shipped: '#e9d5ff',
      delivered: '#dcfce7',
      cancelled: '#fee2e2',
    };
    const textColors: Record<string, string> = {
      pending: '#d97706',
      confirmed: '#2563eb',
      shipped: '#9333ea',
      delivered: '#16a34a',
      cancelled: '#dc2626',
    };
    return { bg: colorsMap[status] || '#f3f4f6', text: textColors[status] || '#6b7280' };
  };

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

  if (!profile) {
    return (
      <>
        <Navbar />
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ color: colors.muted }}>Please log in to view your account.</p>
          <Link href="/login">
            <button style={{
              marginTop: "20px",
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              padding: "10px 24px",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
              Login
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
      <div style={{ position: "relative", overflow: "hidden", background: colors.ivory, padding: "40px 28px" }}>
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
            }}>MY ACCOUNT</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Dashboard</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            My <em style={{ color: colors.olive, fontStyle: "italic" }}>Account</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem" }}>
            Manage your profile, orders and preferences
          </p>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px" }}>
        {/* Welcome Card */}
        <div style={{
          background: `linear-gradient(135deg, ${colors.charcoal} 0%, #4a5a60 100%)`,
          borderRadius: "24px",
          padding: "32px",
          marginBottom: "32px",
          color: colors.white
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: `rgba(255,255,255,0.2)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              fontWeight: "bold"
            }}>
              {profile.name?.charAt(0) || 'U'}
            </div>
            <div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                marginBottom: "4px"
              }}>Welcome back, {profile.name}!</h2>
              <p style={{ opacity: 0.8, fontSize: ".85rem" }}>{profile.email}</p>
              <p style={{ opacity: 0.6, fontSize: ".75rem", marginTop: "4px" }}>
                Member since {formatDate(profile.created_at || new Date().toISOString())}
              </p>
            </div>
          </div>
        </div>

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
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
            transition: "all 0.2s ease"
          }}>
            <div style={{
              width: "50px",
              height: "50px",
              borderRadius: "15px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <ShoppingBag size={24} color={colors.olive} />
            </div>
            <div>
              <p style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.charcoal }}>{recentOrders.length}</p>
              <p style={{ fontSize: ".8rem", color: colors.muted }}>Recent Orders</p>
            </div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
            transition: "all 0.2s ease"
          }}>
            <div style={{
              width: "50px",
              height: "50px",
              borderRadius: "15px",
              background: `rgba(232,76,30,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Heart size={24} color={colors.terra} />
            </div>
            <div>
              <p style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.charcoal }}>{wishlistCount}</p>
              <p style={{ fontSize: ".8rem", color: colors.muted }}>Wishlist Items</p>
            </div>
          </div>
        </div>

        {/* Quick Links Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "40px"
        }}>
          {/* Profile Settings */}
          <Link href="/account/profile" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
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
                <User size={22} color={colors.olive} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Profile Settings</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>Manage your personal information</p>
              </div>
            </div>
          </Link>

          {/* My Orders */}
          <Link href="/account/orders" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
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
                <Package size={22} color={colors.olive} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>My Orders</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>Track and manage your orders</p>
              </div>
            </div>
          </Link>

          {/* Wishlist */}
          <Link href="/account/wishlist" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              <div style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `rgba(232,76,30,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Heart size={22} color={colors.terra} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Wishlist</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>Your saved items</p>
              </div>
            </div>
          </Link>

          {/* Notifications */}
          <Link href="/account/notifications" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              <div style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `rgba(196,164,90,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Bell size={22} color={colors.gold} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Notifications</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>View your alerts</p>
              </div>
            </div>
          </Link>

          {/* Addresses */}
          <Link href="/account/addresses" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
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
                <MapPin size={22} color={colors.olive} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Addresses</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>Manage your shipping addresses</p>
              </div>
            </div>
          </Link>

          {/* Payment Methods */}
          <Link href="/account/payments" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              <div style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `rgba(232,76,30,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <CreditCard size={22} color={colors.terra} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Payment Methods</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>Manage your payment options</p>
              </div>
            </div>
          </Link>

          {/* Returns */}
          <Link href="/account/returns" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}>
              <div style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `rgba(196,164,90,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Truck size={22} color={colors.gold} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Returns</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>Request and track returns</p>
              </div>
            </div>
          </Link>

          {/* Support Tickets */}
          <Link href="/account/support-tickets" style={{ textDecoration: "none" }}>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              transition: "all 0.2s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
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
                <MessageSquare size={22} color={colors.olive} />
              </div>
              <div>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Support Tickets</h3>
                <p style={{ fontSize: ".75rem", color: colors.muted }}>View your support tickets</p>
              </div>
            </div>
          </Link>

          {/* Logout Button */}
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
            transition: "all 0.2s ease",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            e.currentTarget.style.borderColor = colors.terra;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.borderColor = colors.cream;
          }}
          onClick={handleLogout}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: `rgba(232,76,30,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <LogOut size={22} color={colors.terra} />
            </div>
            <div>
              <h3 style={{ fontWeight: 600, color: colors.terra, marginBottom: "4px" }}>Logout</h3>
              <p style={{ fontSize: ".75rem", color: colors.muted }}>Sign out of your account</p>
            </div>
          </div>
        </div>

        {/* Recent Orders Section */}
        {recentOrders.length > 0 && (
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "28px"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.3rem",
                color: colors.charcoal
              }}>Recent Orders</h2>
              <Link href="/account/orders">
                <button style={{
                  background: "transparent",
                  border: "none",
                  color: colors.olive,
                  fontSize: ".8rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  transition: "color 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.charcoal}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.olive}>
                  View All →
                </button>
              </Link>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {recentOrders.map((order) => {
                const { bg, text } = getStatusColor(order.status);
                return (
                  <Link href={`/account/orders/${order.id}`} key={order.id} style={{ textDecoration: "none" }}>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px",
                      background: `rgba(117,133,69,0.03)`,
                      borderRadius: "16px",
                      flexWrap: "wrap",
                      gap: "12px",
                      transition: "all 0.2s ease",
                      cursor: "pointer"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `rgba(117,133,69,0.08)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `rgba(117,133,69,0.03)`;
                    }}>
                      <div>
                        <p style={{ fontWeight: 600, color: colors.charcoal }}>#{order.order_number}</p>
                        <p style={{ fontSize: ".75rem", color: colors.muted, marginTop: "4px" }}>
                          {formatDate(order.created_at)}
                        </p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontWeight: 700, color: colors.olive }}>
                          PKR {order.total_amount?.toLocaleString()}
                        </p>
                        <span style={{
                          display: "inline-block",
                          padding: "2px 10px",
                          borderRadius: "20px",
                          fontSize: ".7rem",
                          fontWeight: 600,
                          background: bg,
                          color: text,
                          marginTop: "6px"
                        }}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}