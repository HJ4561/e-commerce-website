// src/app/wishlist/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { wishlistAPI, cartAPI, WishlistResponse, WishlistItem } from '@/lib/api';
import { Heart, Trash2, ShoppingBag, Eye, MoveRight, Sparkles, ShoppingCart, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState<number | null>(null);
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
    if (token) {
      loadWishlist();
    } else {
      setLoading(false);
    }
  }, []);

  const loadWishlist = async () => {
    setLoading(true);
    try {
      const response = await wishlistAPI.getWishlist() as WishlistResponse;
      setWishlistItems(response.wishlist?.items || []);
    } catch (error) {
      console.error('Error loading wishlist:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to load wishlist';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId: number) => {
    try {
      await wishlistAPI.removeFromWishlist(productId);
      await loadWishlist();
      toast.success('Removed from wishlist');
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to remove item';
      toast.error(errorMessage);
    }
  };

  const addToCart = async (productId: number) => {
    setAddingToCart(productId);
    try {
      await cartAPI.addItem({ product_id: productId, quantity: 1 });
      toast.success('Added to cart!');
      // Optionally remove from wishlist after adding to cart
      // await removeFromWishlist(productId);
    } catch (error) {
      console.error('Error adding to cart:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to add to cart';
      toast.error(errorMessage);
    } finally {
      setAddingToCart(null);
    }
  };

  const formatPrice = (price: any): string => {
    if (!price) return '0';
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return numPrice.toLocaleString();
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
            <Heart size={40} color={colors.muted} />
          </div>
          <h2 style={{ fontSize: "1.5rem", color: colors.charcoal, marginBottom: "12px" }}>Please Login to View Wishlist</h2>
          <p style={{ color: colors.muted, marginBottom: "24px" }}>You need to be logged in to access your wishlist.</p>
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
            }}>MY SAVED</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Your favorite items</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            My <em style={{ color: colors.olive, fontStyle: "italic" }}>Wishlist</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem" }}>
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {wishlistItems.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "60px 20px",
            background: colors.white,
            borderRadius: "28px",
            border: `1px solid ${colors.cream}`
          }}>
            <div style={{
              width: "100px",
              height: "100px",
              borderRadius: "50px",
              background: `rgba(117,133,69,0.08)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px"
            }}>
              <Heart size={48} color={colors.muted} />
            </div>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 600, color: colors.charcoal, marginBottom: "12px" }}>Your wishlist is empty</h2>
            <p style={{ color: colors.muted, marginBottom: "28px" }}>
              Save your favorite items here and they'll appear in your wishlist.
            </p>
            <Link href="/products">
              <button style={{
                padding: "12px 32px",
                background: colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
              onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                Browse Products <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        ) : (
          <>
            {/* Wishlist Stats */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "32px"
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 16px",
                background: `rgba(117,133,69,0.08)`,
                borderRadius: "30px"
              }}>
                <Sparkles size={16} color={colors.olive} />
                <span style={{ fontSize: ".8rem", color: colors.charcoal }}>{wishlistItems.length} items saved</span>
              </div>
              <button
                onClick={() => {
                  if (confirm("Clear all items from your wishlist?")) {
                    wishlistItems.forEach(item => removeFromWishlist(item.product?.id));
                  }
                }}
                style={{
                  padding: "6px 16px",
                  background: "transparent",
                  border: `1px solid ${colors.cream}`,
                  borderRadius: "30px",
                  fontSize: ".75rem",
                  cursor: "pointer",
                  color: colors.muted,
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.terra;
                  e.currentTarget.style.color = colors.terra;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.cream;
                  e.currentTarget.style.color = colors.muted;
                }}
              >
                Clear All
              </button>
            </div>

            {/* Wishlist Grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "28px"
            }}>
              {wishlistItems.map((item, index) => (
                <div
                  key={item.id}
                  style={{
                    background: colors.white,
                    borderRadius: "24px",
                    overflow: "hidden",
                    border: `1px solid ${colors.cream}`,
                    transition: "all 0.3s ease",
                    animation: `fadeUp 0.4s ${index * 80}ms ease forwards`,
                    opacity: 0,
                    position: "relative"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Image Section */}
                  <Link href={`/products/${item.product?.id}`}>
                    <div style={{
                      aspectRatio: "1/1",
                      overflow: "hidden",
                      position: "relative",
                      background: colors.ivory
                    }}>
                      <img
                        src={item.product?.primary_image || `https://placehold.co/400x400?text=${encodeURIComponent(item.product?.name || 'Product')}`}
                        alt={item.product?.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.5s ease"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.08)"}
                        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://placehold.co/400x400?text=${encodeURIComponent(item.product?.name?.substring(0, 10) || 'Product')}`;
                        }}
                      />
                      {/* Remove Button Overlay */}
                      <button
                        onClick={() => removeFromWishlist(item.product?.id)}
                        style={{
                          position: "absolute",
                          top: "12px",
                          right: "12px",
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "rgba(255,255,255,0.95)",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: colors.muted,
                          transition: "all 0.2s ease",
                          backdropFilter: "blur(4px)"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = colors.terra;
                          e.currentTarget.style.color = colors.white;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "rgba(255,255,255,0.95)";
                          e.currentTarget.style.color = colors.muted;
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </Link>
                  
                  {/* Content Section */}
                  <div style={{ padding: "20px" }}>
                    <Link href={`/products/${item.product?.id}`} style={{ textDecoration: "none" }}>
                      <h3 style={{
                        fontWeight: 600,
                        color: colors.charcoal,
                        marginBottom: "4px",
                        fontSize: "1rem",
                        lineHeight: 1.4,
                        transition: "color 0.2s ease"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
                      onMouseLeave={(e) => e.currentTarget.style.color = colors.charcoal}>
                        {item.product?.name}
                      </h3>
                    </Link>
                    
                    <p style={{
                      color: colors.olive,
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      marginBottom: "16px"
                    }}>
                      PKR {formatPrice(item.product?.price)}
                    </p>
                    
                    <div style={{ display: "flex", gap: "12px" }}>
                      <button
                        onClick={() => addToCart(item.product?.id)}
                        disabled={addingToCart === item.product?.id}
                        style={{
                          flex: 1,
                          background: addingToCart === item.product?.id ? colors.muted : colors.charcoal,
                          color: colors.white,
                          border: "none",
                          borderRadius: "40px",
                          padding: "10px 12px",
                          fontSize: ".8rem",
                          fontWeight: 600,
                          cursor: addingToCart === item.product?.id ? "not-allowed" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          transition: "all 0.2s ease"
                        }}
                        onMouseEnter={(e) => {
                          if (addingToCart !== item.product?.id) e.currentTarget.style.background = colors.olive;
                        }}
                        onMouseLeave={(e) => {
                          if (addingToCart !== item.product?.id) e.currentTarget.style.background = colors.charcoal;
                        }}
                      >
                        {addingToCart === item.product?.id ? (
                          <>
                            <div style={{ width: "14px", height: "14px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.6s linear infinite" }} />
                            Adding...
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={14} /> Add to Cart
                          </>
                        )}
                      </button>
                      
                      <Link href={`/products/${item.product?.id}`} style={{ textDecoration: "none", flexShrink: 0 }}>
                        <button
                          style={{
                            padding: "10px 14px",
                            background: "transparent",
                            border: `1px solid ${colors.cream}`,
                            borderRadius: "40px",
                            fontSize: ".8rem",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            color: colors.charcoal,
                            transition: "all 0.2s ease"
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = colors.olive;
                            e.currentTarget.style.color = colors.olive;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = colors.cream;
                            e.currentTarget.style.color = colors.charcoal;
                          }}
                        >
                          <Eye size={14} /> View
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping CTA */}
            <div style={{
              marginTop: "48px",
              textAlign: "center",
              padding: "32px",
              background: colors.ivory,
              borderRadius: "24px"
            }}>
              <p style={{ color: colors.muted, marginBottom: "16px" }}>
                Love what you see? Discover more amazing products!
              </p>
              <Link href="/products">
                <button style={{
                  padding: "12px 32px",
                  background: colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                  Continue Shopping <MoveRight size={16} />
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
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
      `}</style>
    </>
  );
}