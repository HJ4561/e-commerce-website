// src/app/compare/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { productAPI, cartAPI, wishlistAPI } from "@/lib/api";
import { X, Star, ShieldCheck, ShieldX, Heart, ShoppingBag, GitCompare, Trash2, Plus } from "lucide-react";
import toast from "react-hot-toast";

interface Product {
  id: number;
  name: string;
  price: number;
  prist_price?: number;
  description?: string;
  in_stock: boolean;
  stock?: number;
  category_name?: string;
  primary_image?: string;
  rating?: number;
  review_count?: number;
}

export default function ComparePage() {
  const searchParams = useSearchParams();
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [addingToCart, setAddingToCart] = useState<number | null>(null);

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
    
    // Get compare IDs from URL query params
    const idsParam = searchParams.get('ids');
    if (idsParam) {
      const ids = idsParam.split(',').map(Number).filter(id => !isNaN(id));
      setCompareIds(ids.slice(0, 4)); // Max 4 products
    } else {
      // Load from localStorage if no URL params
      const stored = localStorage.getItem('compare-products');
      if (stored) {
        setCompareIds(JSON.parse(stored).slice(0, 4));
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (compareIds.length > 0) {
      loadProducts();
    } else {
      setLoading(false);
    }
    if (isLoggedIn) {
      loadWishlist();
    }
  }, [compareIds, isLoggedIn]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const productPromises = compareIds.map(id => productAPI.getById(id));
      const results = await Promise.all(productPromises);
      setProducts(results as Product[]);
    } catch (error) {
      console.error('Error loading products for comparison:', error);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const loadWishlist = async () => {
    try {
      const response = await wishlistAPI.getWishlist();
      const items = response.wishlist?.items || [];
      setWishlistIds(items.map((item: any) => item.product?.id));
    } catch (error) {
      console.error('Error loading wishlist:', error);
    }
  };

  const removeProduct = (id: number) => {
    const newIds = compareIds.filter(i => i !== id);
    setCompareIds(newIds);
    localStorage.setItem('compare-products', JSON.stringify(newIds));
    // Update URL without reload
    const url = new URL(window.location.href);
    if (newIds.length > 0) {
      url.searchParams.set('ids', newIds.join(','));
    } else {
      url.searchParams.delete('ids');
    }
    window.history.pushState({}, '', url.toString());
    toast.success('Product removed from comparison');
  };

  const clearAll = () => {
    setCompareIds([]);
    localStorage.removeItem('compare-products');
    const url = new URL(window.location.href);
    url.searchParams.delete('ids');
    window.history.pushState({}, '', url.toString());
    toast.success('All products removed from comparison');
  };

  const addToCart = async (productId: number) => {
    setAddingToCart(productId);
    try {
      await cartAPI.addItem({ product_id: productId, quantity: 1 });
      toast.success('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setAddingToCart(null);
    }
  };

  const toggleWishlist = async (productId: number) => {
    if (!isLoggedIn) {
      toast.error('Please login to add to wishlist');
      return;
    }
    try {
      if (wishlistIds.includes(productId)) {
        await wishlistAPI.removeFromWishlist(productId);
        setWishlistIds(prev => prev.filter(id => id !== productId));
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.addToWishlist(productId);
        setWishlistIds(prev => [...prev, productId]);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      toast.error('Failed to update wishlist');
    }
  };

  const formatPrice = (price: any): string => {
    if (!price) return '0';
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return numPrice.toLocaleString();
  };

  const specs = [
    { key: "price", label: "Price" },
    { key: "rating", label: "Rating" },
    { key: "category", label: "Category" },
    { key: "availability", label: "Availability" },
    { key: "description", label: "Description" },
  ];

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

      <section style={{
        background: `linear-gradient(to bottom, ${colors.ivory}, #f7f3ea 40%, #eef2e6 100%)`,
        minHeight: "100vh",
        padding: "70px 28px 100px",
      }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          {/* HEADER */}
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(117,133,69,.10)",
              border: "1px solid rgba(117,133,69,.16)",
              fontSize: ".72rem",
              letterSpacing: ".14em",
              textTransform: "uppercase",
              fontWeight: 700,
              color: colors.olive,
              marginBottom: "22px",
            }}>
              Side By Side Comparison
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.3rem,5vw,4.4rem)",
              lineHeight: 1.05,
              color: colors.charcoal,
              marginBottom: "18px",
            }}>
              Compare Products
            </h1>

            <p style={{
              maxWidth: "640px",
              margin: "0 auto",
              color: "rgba(56,67,71,.72)",
              lineHeight: 1.8,
              fontSize: ".98rem",
            }}>
              Discover the subtle differences in craftsmanship, material, and
              functionality before choosing the perfect piece for your space.
            </p>
          </div>

          {/* EMPTY STATE */}
          {products.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "80px 24px",
              background: "rgba(255,255,255,.55)",
              borderRadius: "30px",
              border: "1px solid rgba(117,133,69,.12)",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{
                width: "80px",
                height: "80px",
                borderRadius: "40px",
                background: `rgba(117,133,69,0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px"
              }}>
                <GitCompare size={40} color={colors.muted} />
              </div>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.8rem",
                marginBottom: "12px",
                color: colors.charcoal,
              }}>
                No Products Selected
              </h2>
              <p style={{ color: colors.muted, marginBottom: "28px" }}>
                Browse our curated collection and add products to compare.
              </p>
              <Link href="/products">
                <button style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "54px",
                  padding: "0 32px",
                  borderRadius: "999px",
                  background: colors.charcoal,
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 700,
                  letterSpacing: ".04em",
                  textTransform: "uppercase",
                  fontSize: ".84rem",
                  transition: "all .3s ease",
                  cursor: "pointer",
                  border: "none"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                  Browse Products
                </button>
              </Link>
            </div>
          ) : (
            <>
              {/* Clear All Button */}
              {compareIds.length > 1 && (
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
                  <button
                    onClick={clearAll}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "8px 20px",
                      background: "transparent",
                      border: `1px solid ${colors.cream}`,
                      borderRadius: "30px",
                      fontSize: ".8rem",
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
                    <Trash2 size={14} /> Clear All
                  </button>
                </div>
              )}

              {/* Comparison Table */}
              <div style={{
                overflowX: "auto",
                borderRadius: "34px",
                background: "rgba(255,255,255,.45)",
                border: "1px solid rgba(117,133,69,.12)",
                backdropFilter: "blur(14px)",
                boxShadow: "0 30px 70px rgba(0,0,0,.05)",
              }}>
                <table style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "920px",
                }}>
                  <thead>
                    <tr>
                      {/* FEATURE COLUMN */}
                      <th style={{
                        padding: "34px 26px",
                        textAlign: "left",
                        minWidth: "220px",
                        borderBottom: "1px solid rgba(117,133,69,.10)",
                        background: "linear-gradient(to bottom, rgba(255,255,255,.35), transparent)",
                      }}>
                        <div style={{
                          fontSize: ".76rem",
                          textTransform: "uppercase",
                          letterSpacing: ".16em",
                          color: colors.olive,
                          fontWeight: 700,
                          marginBottom: "10px",
                        }}>
                          Features
                        </div>
                        <div style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "1.6rem",
                          color: colors.charcoal,
                        }}>
                          Product Details
                        </div>
                      </th>

                      {/* PRODUCT COLUMNS */}
                      {products.map((p) => (
                        <th key={p.id} style={{
                          padding: "34px 26px",
                          textAlign: "center",
                          borderBottom: "1px solid rgba(117,133,69,.10)",
                          verticalAlign: "top",
                          position: "relative",
                          background: "rgba(255,255,255,.3)",
                        }}>
                          <button
                            onClick={() => removeProduct(p.id)}
                            style={{
                              position: "absolute",
                              top: "18px",
                              right: "18px",
                              width: "34px",
                              height: "34px",
                              borderRadius: "50%",
                              border: "1px solid rgba(56,67,71,.12)",
                              background: "rgba(255,255,255,.9)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              transition: "all .25s ease",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = colors.terra;
                              e.currentTarget.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "rgba(255,255,255,.9)";
                              e.currentTarget.style.color = colors.charcoal;
                            }}
                          >
                            <X size={15} />
                          </button>

                          <div style={{
                            width: "170px",
                            height: "170px",
                            margin: "0 auto 22px",
                            borderRadius: "28px",
                            overflow: "hidden",
                            background: colors.white,
                            boxShadow: "0 18px 40px rgba(0,0,0,.08)",
                          }}>
                            <img
                              src={p.primary_image || `https://placehold.co/170x170?text=${p.name}`}
                              alt={p.name}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = `https://placehold.co/170x170?text=${p.name.substring(0, 10)}`;
                              }}
                            />
                          </div>

                          <h3 style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "1.1rem",
                            color: colors.charcoal,
                            marginBottom: "8px",
                            lineHeight: 1.3,
                          }}>
                            {p.name}
                          </h3>

                          <div style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "6px 12px",
                            borderRadius: "999px",
                            background: "rgba(117,133,69,.10)",
                            color: colors.olive,
                            fontWeight: 700,
                            fontSize: ".75rem",
                            marginBottom: "12px",
                          }}>
                            <Star size={12} fill={colors.olive} color={colors.olive} />
                            {p.rating || 4.0}
                          </div>

                          {/* Action Buttons */}
                          <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginTop: "12px" }}>
                            <button
                              onClick={() => addToCart(p.id)}
                              disabled={addingToCart === p.id}
                              style={{
                                padding: "8px 14px",
                                background: colors.charcoal,
                                color: "#fff",
                                border: "none",
                                borderRadius: "30px",
                                fontSize: ".7rem",
                                fontWeight: 600,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                transition: "all 0.2s ease"
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                              onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
                            >
                              <ShoppingBag size={12} /> {addingToCart === p.id ? 'Adding...' : 'Add to Cart'}
                            </button>
                            <button
                              onClick={() => toggleWishlist(p.id)}
                              style={{
                                padding: "8px 12px",
                                background: wishlistIds.includes(p.id) ? colors.terra : "transparent",
                                border: `1px solid ${wishlistIds.includes(p.id) ? colors.terra : colors.cream}`,
                                borderRadius: "30px",
                                cursor: "pointer",
                                color: wishlistIds.includes(p.id) ? "#fff" : colors.charcoal,
                                transition: "all 0.2s ease"
                              }}
                            >
                              <Heart size={12} fill={wishlistIds.includes(p.id) ? "#fff" : "none"} />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {specs.map((spec, idx) => (
                      <tr key={spec.key} style={{
                        borderBottom: idx !== specs.length - 1 ? "1px solid rgba(117,133,69,.08)" : "none",
                      }}>
                        {/* SPEC LABEL */}
                        <td style={{
                          padding: "20px 26px",
                          fontWeight: 700,
                          color: colors.charcoal,
                          fontSize: ".9rem",
                          background: "linear-gradient(to right, rgba(255,255,255,.25), transparent)",
                        }}>
                          {spec.label}
                        </td>

                        {/* SPEC VALUES */}
                        {products.map((p) => (
                          <td key={`${p.id}-${spec.key}`} style={{
                            padding: "20px",
                            textAlign: "center",
                            color: "rgba(56,67,71,.82)",
                            lineHeight: 1.6,
                            fontSize: ".9rem",
                          }}>
                            {spec.key === "price" && (
                              <div>
                                <span style={{
                                  fontSize: "1.1rem",
                                  fontWeight: 700,
                                  color: colors.olive,
                                }}>
                                  PKR {formatPrice(p.price)}
                                </span>
                                {p.prist_price && (
                                  <div style={{
                                    fontSize: ".75rem",
                                    color: colors.muted,
                                    textDecoration: "line-through",
                                    marginTop: "2px"
                                  }}>
                                    PKR {formatPrice(p.prist_price)}
                                  </div>
                                )}
                              </div>
                            )}

                            {spec.key === "rating" && (
                              <div>
                                <div style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: "4px",
                                  marginBottom: "4px",
                                }}>
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                      key={star}
                                      size={14}
                                      fill={star <= (p.rating || 4) ? colors.gold : "none"}
                                      color={colors.gold}
                                    />
                                  ))}
                                </div>
                                <span style={{ color: colors.muted, fontSize: ".7rem" }}>
                                  ({p.review_count || 0} reviews)
                                </span>
                              </div>
                            )}

                            {spec.key === "category" && (
                              <span style={{
                                display: "inline-block",
                                padding: "4px 12px",
                                borderRadius: "20px",
                                background: "rgba(117,133,69,.10)",
                                color: colors.olive,
                                fontWeight: 600,
                                fontSize: ".75rem",
                              }}>
                                {p.category_name || "Uncategorized"}
                              </span>
                            )}

                            {spec.key === "availability" && (
                              p.in_stock && (p.stock ?? 0) > 0 ? (
                                <div style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: "6px",
                                  color: "#4f7a3d",
                                  fontWeight: 600,
                                  fontSize: ".8rem",
                                }}>
                                  <ShieldCheck size={16} />
                                  In Stock
                                  {(p.stock ?? 0) > 0 && <span style={{ fontSize: ".7rem", color: colors.muted }}>({p.stock})</span>}
                                </div>
                              ) : (
                                <div style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: "6px",
                                  color: colors.terra,
                                  fontWeight: 600,
                                  fontSize: ".8rem",
                                }}>
                                  <ShieldX size={16} />
                                  Out of Stock
                                </div>
                              )
                            )}

                            {spec.key === "description" && (
                              <div style={{
                                maxWidth: "220px",
                                margin: "0 auto",
                                fontSize: ".8rem",
                                lineHeight: 1.5,
                                color: colors.muted
                              }}>
                                {p.description?.substring(0, 100) || "No description available"}
                                {p.description && p.description.length > 100 && "..."}
                              </div>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add More Products Button */}
              {compareIds.length < 4 && (
                <div style={{ textAlign: "center", marginTop: "40px" }}>
                  <Link href="/products">
                    <button style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "12px 28px",
                      background: "transparent",
                      border: `2px solid ${colors.cream}`,
                      borderRadius: "50px",
                      fontSize: ".85rem",
                      fontWeight: 600,
                      cursor: "pointer",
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
                    }}>
                      <Plus size={16} /> Add More Products to Compare
                    </button>
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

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