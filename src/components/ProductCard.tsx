// src/components/ProductCard.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import toast from "react-hot-toast";
import { cartAPI, wishlistAPI } from "@/lib/api";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number | string;
    prist_price?: number | string;
    primary_image?: string;
    category_name?: string;
    rating?: number;
    review_count?: number;
    in_stock?: boolean;
  };
  delay?: number;
  onQuickView?: (product: any) => void;
}

export default function ProductCard({ product, delay = 0, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);

  const formatPrice = (price: any): string => {
    if (!price) return '0';
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return numPrice.toLocaleString();
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAddingToCart(true);
    try {
      await cartAPI.addItem({ product_id: product.id, quantity: 1 });
      toast.success('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (inWishlist) {
        await wishlistAPI.removeFromWishlist(product.id);
        setInWishlist(false);
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.addToWishlist(product.id);
        setInWishlist(true);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      toast.error('Failed to update wishlist');
    }
  };

  return (
    <div
      style={{
        borderRadius: "var(--r-xl)",
        overflow: "hidden",
        background: "var(--bg-card)",
        border: "1.5px solid var(--border-light)",
        boxShadow: isHovered ? "var(--shadow-lg)" : "var(--shadow-sm)",
        transform: isHovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all .4s cubic-bezier(.34,1.56,.64,1)",
        animation: `fadeUp .5s ${delay}ms ease forwards`,
        opacity: 0,
        cursor: "pointer",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <Link href={`/products/${product.id}`} style={{ textDecoration: "none", display: "block", position: "relative" }}>
        <div style={{
          position: "relative",
          overflow: "hidden",
          aspectRatio: "1/1",
          background: "var(--bg-secondary)",
        }}>
          <img
            src={product.primary_image || `https://placehold.co/400x400?text=${encodeURIComponent(product.name)}`}
            alt={product.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: isHovered ? "scale(1.08)" : "scale(1)",
              transition: "transform .55s cubic-bezier(.34,1.56,.64,1)",
            }}
          />
          {/* Quick action buttons - appear on hover */}
          <div style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? "translateX(0)" : "translateX(20px)",
            transition: "all .35s cubic-bezier(.34,1.56,.64,1)",
          }}>
            <button
              onClick={handleWishlist}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "none",
                background: inWishlist ? "var(--terra)" : "rgba(255,255,255,0.95)",
                color: inWishlist ? "#fff" : "var(--text-secondary)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transition: "all .2s ease",
              }}
            >
              <Heart size={16} fill={inWishlist ? "#fff" : "none"} />
            </button>
            {onQuickView && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onQuickView(product); }}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "none",
                  background: "rgba(255,255,255,0.95)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  transition: "all .2s ease",
                }}
              >
                <Eye size={16} />
              </button>
            )}
          </div>
          {product.prist_price && product.prist_price > product.price && (
            <div style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              background: "var(--terra)",
              color: "#fff",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: ".65rem",
              fontWeight: 700,
              letterSpacing: ".06em",
            }}>
              SALE
            </div>
          )}
          {!product.in_stock && (
            <div style={{
              position: "absolute",
              inset: 0,
              background: "rgba(12,28,16,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(4px)",
            }}>
              <span style={{
                background: "rgba(255,255,255,0.95)",
                color: "var(--text-primary)",
                padding: "8px 20px",
                borderRadius: "999px",
                fontSize: ".7rem",
                fontWeight: 700,
                letterSpacing: ".08em",
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
              }}>
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div style={{
        padding: "18px 20px 20px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}>
        {product.category_name && (
          <div style={{
            fontSize: ".62rem",
            color: "var(--fern)",
            fontWeight: 700,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            marginBottom: "6px",
          }}>
            {product.category_name}
          </div>
        )}
        <Link href={`/products/${product.id}`} style={{ textDecoration: "none" }}>
          <h3 style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "1rem",
            fontWeight: 400,
            color: "var(--text-primary)",
            marginBottom: "6px",
            lineHeight: 1.3,
            transition: "color .2s ease",
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = "var(--fern)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-primary)"}>
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.rating && (
          <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "10px" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={12}
                  fill={star <= (product.rating || 0) ? "var(--saffron)" : "none"}
                  color="var(--saffron)"
                />
              ))}
            </div>
            <span style={{ fontSize: ".65rem", color: "var(--text-muted)" }}>
              ({product.review_count || 0})
            </span>
          </div>
        )}

        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "auto",
        }}>
          <div>
            <span style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "1.15rem",
              fontWeight: 400,
              color: "var(--terra)",
            }}>
              PKR {formatPrice(product.price)}
            </span>
            {product.prist_price && product.prist_price > product.price && (
              <span style={{
                fontSize: ".7rem",
                color: "var(--text-muted)",
                textDecoration: "line-through",
                marginLeft: "8px",
              }}>
                PKR {formatPrice(product.prist_price)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.in_stock || addingToCart}
            style={{
              padding: "8px 14px",
              borderRadius: "var(--r-md)",
              border: "1.5px solid",
              borderColor: addingToCart ? "var(--fern-light)" : "var(--border-mid)",
              background: addingToCart ? "var(--fern-pale)" : "transparent",
              color: addingToCart ? "var(--fern-deep)" : "var(--text-secondary)",
              cursor: !product.in_stock ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: ".72rem",
              fontWeight: 600,
              transition: "all .22s ease",
              opacity: !product.in_stock ? 0.5 : 1,
            }}
            onMouseEnter={(e) => {
              if (product.in_stock && !addingToCart) {
                e.currentTarget.style.background = "var(--fern)";
                e.currentTarget.style.borderColor = "var(--fern)";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (product.in_stock && !addingToCart) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "var(--border-mid)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }
            }}
          >
            {addingToCart ? (
              <>
                <span style={{ display: "inline-block", width: "12px", height: "12px", border: "2px solid var(--fern-deep)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.6s linear infinite" }} />
              </>
            ) : (
              <>
                <ShoppingBag size={13} /> Add
              </>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}