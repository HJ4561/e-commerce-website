// src/app/cart/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { cartAPI, Cart, CartItem } from '@/lib/api';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag, CreditCard, Truck, Shield, Gift } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [couponCode, setCouponCode] = useState('');
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);
    loadCart();
  }, []);

  const loadCart = async () => {
    setLoading(true);
    try {
      const response = await cartAPI.getCart();
      if (response && response.cart) {
        setCart(response.cart);
      } else {
        setCart(null);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      if (isLoggedIn) {
        toast.error('Failed to load cart');
      }
      setCart(null);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      await cartAPI.updateItem(itemId, newQuantity);
      await loadCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to update quantity';
      toast.error(errorMessage);
    }
  };

  const removeItem = async (itemId: number) => {
    try {
      await cartAPI.removeItem(itemId);
      await loadCart();
      toast.success('Item removed');
    } catch (error) {
      console.error('Error removing item:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to remove item';
      toast.error(errorMessage);
    }
  };

  const applyCoupon = async () => {
    if (!couponCode) {
      toast.error('Please enter a coupon code');
      return;
    }
    setApplyingCoupon(true);
    try {
      await cartAPI.applyCoupon(couponCode);
      await loadCart();
      toast.success('Coupon applied!');
      setCouponCode('');
    } catch (error) {
      console.error('Error applying coupon:', error);
      const errorMessage = error instanceof Error ? error.message : 'Invalid coupon code';
      toast.error(errorMessage);
    } finally {
      setApplyingCoupon(false);
    }
  };

  const removeCoupon = async () => {
    try {
      await cartAPI.removeCoupon();
      await loadCart();
      toast.success('Coupon removed');
    } catch (error) {
      console.error('Error removing coupon:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to remove coupon';
      toast.error(errorMessage);
    }
  };

  const clearCart = async () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      try {
        await cartAPI.clearCart();
        await loadCart();
        toast.success('Cart cleared');
      } catch (error) {
        console.error('Error clearing cart:', error);
        const errorMessage = error instanceof Error ? error.message : 'Failed to clear cart';
        toast.error(errorMessage);
      }
    }
  };

  const proceedToCheckout = () => {
    router.push('/checkout');
  };

  const formatPrice = (price: any): string => {
    if (!price) return '0';
    const numPrice = typeof price === 'string' ? parseInt(price) : price;
    return numPrice.toLocaleString();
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

  if (!cart || cart.item_count === 0) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 16px" }}>
          <div style={{
            width: "80px",
            height: "80px",
            background: colors.cream,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px"
          }}>
            <ShoppingBag size={40} color={colors.muted} />
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.8rem",
            color: colors.charcoal,
            marginBottom: "12px",
            textAlign: "center"
          }}>Your cart is empty</h2>
          <p style={{ color: colors.muted, marginBottom: "24px", textAlign: "center" }}>
            Looks like you haven't added any items yet
          </p>
          <Link href="/products">
            <button style={{
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              padding: "12px 32px",
              fontSize: ".9rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
              Continue Shopping →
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
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Your <em style={{ color: colors.olive, fontStyle: "italic" }}>Cart</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem" }}>
            {cart.item_count} {cart.item_count === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
      </div>

      {/* Cart Section */}
      <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "48px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "48px" }} className="cart-grid-responsive">
          {/* Cart Items */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: colors.charcoal }}>Shopping Cart</h2>
              <button
                onClick={clearCart}
                style={{
                  background: "transparent",
                  border: "none",
                  color: colors.terra,
                  fontSize: ".8rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                <Trash2 size={14} /> Clear Cart
              </button>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {cart.items?.map((item: CartItem) => (
                <div key={item.id} style={{
                  display: "flex",
                  gap: "20px",
                  padding: "20px",
                  background: colors.white,
                  borderRadius: "20px",
                  border: `1px solid ${colors.cream}`,
                  transition: "all 0.2s ease"
                }}>
                  <img
                    src={item.product?.primary_image || 'https://placehold.co/100x100?text=Product'}
                    alt={item.product?.name}
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "12px",
                      background: colors.ivory
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1rem",
                      fontWeight: 600,
                      color: colors.charcoal,
                      marginBottom: "4px"
                    }}>{item.product?.name}</h3>
                    <p style={{ color: colors.olive, fontWeight: 700, fontSize: ".9rem" }}>
                      PKR {formatPrice(item.product?.price)}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${colors.cream}`, borderRadius: "30px" }}>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          style={{ padding: "6px 12px", border: "none", background: "transparent", cursor: "pointer", borderRadius: "30px 0 0 30px" }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ width: "32px", textAlign: "center", fontSize: ".85rem", fontWeight: 500 }}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{ padding: "6px 12px", border: "none", background: "transparent", cursor: "pointer", borderRadius: "0 30px 30px 0" }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        style={{
                          padding: "6px",
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          color: colors.muted,
                          transition: "color 0.2s ease"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.terra}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: 700, color: colors.charcoal, fontSize: "1.1rem" }}>
                      PKR {formatPrice(item.total_price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div>
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "28px",
              position: "sticky",
              top: "100px"
            }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.3rem",
                color: colors.charcoal,
                marginBottom: "24px",
                paddingBottom: "16px",
                borderBottom: `1px solid ${colors.cream}`
              }}>Order Summary</h2>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: colors.muted }}>Subtotal</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>PKR {formatPrice(cart.subtotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: colors.muted }}>Discount</span>
                  <span style={{ color: colors.terra, fontWeight: 500 }}>- PKR {formatPrice(cart.discount_amount)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: colors.muted }}>Shipping</span>
                  <span style={{ color: colors.olive, fontWeight: 500 }}>Free</span>
                </div>
                <div style={{
                  marginTop: "8px",
                  paddingTop: "16px",
                  borderTop: `1px solid ${colors.cream}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <span style={{ fontWeight: 600, color: colors.charcoal }}>Total</span>
                  <span style={{ fontWeight: 700, fontSize: "1.3rem", color: colors.olive }}>
                    PKR {formatPrice(cart.total)}
                  </span>
                </div>
              </div>
              
              {/* Coupon Section */}
              {cart.coupon_code ? (
                <div style={{
                  background: `rgba(117,133,69,0.1)`,
                  borderRadius: "12px",
                  padding: "12px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "24px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Gift size={16} color={colors.olive} />
                    <span style={{ fontSize: ".8rem", color: colors.olive, fontWeight: 500 }}>
                      Coupon {cart.coupon_code} applied
                    </span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: colors.terra,
                      fontSize: ".75rem",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div style={{ marginBottom: "24px" }}>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      style={{
                        flex: 1,
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "30px",
                        outline: "none",
                        fontSize: ".85rem",
                        transition: "all 0.2s ease"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                    />
                    <button
                      onClick={applyCoupon}
                      disabled={applyingCoupon}
                      style={{
                        padding: "12px 24px",
                        background: colors.charcoal,
                        color: colors.white,
                        border: "none",
                        borderRadius: "30px",
                        fontSize: ".85rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        opacity: applyingCoupon ? 0.7 : 1
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                      onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
              
              <button
                onClick={proceedToCheckout}
                style={{
                  width: "100%",
                  background: colors.olive,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  padding: "14px",
                  fontSize: ".95rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                  marginBottom: "20px"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.charcoal}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.olive}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              
              {!isLoggedIn && (
                <p style={{ fontSize: ".75rem", textAlign: "center", color: colors.muted }}>
                  <Link href="/login" style={{ color: colors.olive, textDecoration: "none" }}>Login</Link> to save your cart for next time
                </p>
              )}
              
              {/* Trust Badges */}
              <div style={{
                marginTop: "24px",
                paddingTop: "20px",
                borderTop: `1px solid ${colors.cream}`,
                display: "flex",
                justifyContent: "center",
                gap: "24px",
                flexWrap: "wrap"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Truck size={14} color={colors.olive} />
                  <span style={{ fontSize: ".7rem", color: colors.muted }}>Free Shipping</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <CreditCard size={14} color={colors.olive} />
                  <span style={{ fontSize: ".7rem", color: colors.muted }}>Secure Payment</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Shield size={14} color={colors.olive} />
                  <span style={{ fontSize: ".7rem", color: colors.muted }}>30-Day Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @media (max-width: 900px) {
          .cart-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}