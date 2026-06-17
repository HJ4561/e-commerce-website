// src/app/checkout/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { cartAPI, orderAPI, Cart, CartItem } from '@/lib/api';
import { ChevronLeft, CreditCard, Truck, Lock, Shield, Package, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  payment_method: string;
  notes: string;
}

interface CartResponse {
  cart: Cart;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'PK',
    payment_method: 'COD',
    notes: '',
  });

  // Color constants matching other pages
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
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const response = await cartAPI.getCart() as CartResponse;
      setCart(response.cart);
      if (!response.cart || response.cart.item_count === 0) {
        router.push('/cart');
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      toast.error('Failed to load cart');
      router.push('/cart');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, payment_method: e.target.value });
  };

  const handlePlaceOrder = async () => {
    setProcessing(true);
    try {
      const orderData = {
        payment_method: formData.payment_method,
        shipping_address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}, ${formData.country}`,
        phone: formData.phone,
        notes: formData.notes,
      };
      
      const response = await orderAPI.checkout(orderData) as { order: { id: number } };
      toast.success('Order placed successfully!');
      router.push(`/order-success?id=${response.order.id}`);
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('Failed to place order');
    } finally {
      setProcessing(false);
    }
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
    return null;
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
            }}>SECURE CHECKOUT</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Complete your purchase</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Checkout
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem" }}>
            Complete your order with confidence
          </p>
        </div>
      </div>

      {/* Checkout Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px" }}>
        
        {/* Back to Cart Link */}
        <Link href="/cart" style={{ textDecoration: "none" }}>
          <button style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "transparent",
            border: "none",
            color: colors.muted,
            fontSize: ".85rem",
            cursor: "pointer",
            marginBottom: "24px",
            transition: "color 0.2s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
          onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}>
            <ChevronLeft size={16} /> Back to Cart
          </button>
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "48px" }} className="checkout-grid-responsive">
          
          {/* Left Column - Forms */}
          <div>
            {/* Progress Steps */}
            <div style={{ 
              display: "flex", 
              gap: "8px", 
              marginBottom: "32px",
              background: colors.white,
              padding: "16px 24px",
              borderRadius: "50px",
              border: `1px solid ${colors.cream}`
            }}>
              <button
                onClick={() => setStep(1)}
                style={{
                  flex: 1,
                  padding: "8px 16px",
                  borderRadius: "30px",
                  background: step === 1 ? colors.olive : "transparent",
                  color: step === 1 ? colors.white : colors.charcoal,
                  border: "none",
                  fontSize: ".85rem",
                  fontWeight: step === 1 ? 600 : 500,
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                1. Shipping
              </button>
              <button
                onClick={() => setStep(2)}
                style={{
                  flex: 1,
                  padding: "8px 16px",
                  borderRadius: "30px",
                  background: step === 2 ? colors.olive : "transparent",
                  color: step === 2 ? colors.white : colors.charcoal,
                  border: "none",
                  fontSize: ".85rem",
                  fontWeight: step === 2 ? 600 : 500,
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                2. Payment
              </button>
            </div>

            {/* Step 1 - Shipping Information */}
            {step === 1 && (
              <div style={{
                background: colors.white,
                borderRadius: "24px",
                border: `1px solid ${colors.cream}`,
                padding: "32px"
              }}>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.3rem",
                  color: colors.charcoal,
                  marginBottom: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  <Truck size={20} color={colors.olive} />
                  Shipping Information
                </h2>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          border: `1.5px solid ${colors.cream}`,
                          borderRadius: "14px",
                          outline: "none",
                          fontSize: ".85rem",
                          transition: "all 0.2s ease"
                        }}
                        onFocus={(e) => e.target.style.borderColor = colors.olive}
                        onBlur={(e) => e.target.style.borderColor = colors.cream}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          border: `1.5px solid ${colors.cream}`,
                          borderRadius: "14px",
                          outline: "none",
                          fontSize: ".85rem",
                          transition: "all 0.2s ease"
                        }}
                        onFocus={(e) => e.target.style.borderColor = colors.olive}
                        onBlur={(e) => e.target.style.borderColor = colors.cream}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "14px",
                        outline: "none",
                        fontSize: ".85rem",
                        transition: "all 0.2s ease"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                      required
                    />
                  </div>
                  
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "14px",
                        outline: "none",
                        fontSize: ".85rem",
                        transition: "all 0.2s ease"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                      required
                    />
                  </div>
                  
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>Street Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "14px",
                        outline: "none",
                        fontSize: ".85rem",
                        transition: "all 0.2s ease"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                      required
                    />
                  </div>
                  
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          border: `1.5px solid ${colors.cream}`,
                          borderRadius: "14px",
                          outline: "none",
                          fontSize: ".85rem",
                          transition: "all 0.2s ease"
                        }}
                        onFocus={(e) => e.target.style.borderColor = colors.olive}
                        onBlur={(e) => e.target.style.borderColor = colors.cream}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          border: `1.5px solid ${colors.cream}`,
                          borderRadius: "14px",
                          outline: "none",
                          fontSize: ".85rem",
                          transition: "all 0.2s ease"
                        }}
                        onFocus={(e) => e.target.style.borderColor = colors.olive}
                        onBlur={(e) => e.target.style.borderColor = colors.cream}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>ZIP Code *</label>
                      <input
                        type="text"
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          border: `1.5px solid ${colors.cream}`,
                          borderRadius: "14px",
                          outline: "none",
                          fontSize: ".85rem",
                          transition: "all 0.2s ease"
                        }}
                        onFocus={(e) => e.target.style.borderColor = colors.olive}
                        onBlur={(e) => e.target.style.borderColor = colors.cream}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>Country *</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "14px",
                        outline: "none",
                        fontSize: ".85rem",
                        background: colors.white,
                        cursor: "pointer"
                      }}
                    >
                      <option value="PK">Pakistan</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="AE">UAE</option>
                    </select>
                  </div>
                  
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: ".75rem", fontWeight: 600, color: colors.charcoal }}>Order Notes (optional)</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={3}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "14px",
                        outline: "none",
                        fontSize: ".85rem",
                        fontFamily: "inherit",
                        resize: "vertical"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                      placeholder="Special delivery instructions, etc."
                    />
                  </div>
                  
                  <button
                    onClick={() => setStep(2)}
                    style={{
                      width: "100%",
                      background: colors.charcoal,
                      color: colors.white,
                      border: "none",
                      borderRadius: "30px",
                      padding: "14px",
                      fontSize: ".9rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      transition: "all 0.2s ease",
                      marginTop: "8px"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                    onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
                  >
                    Continue to Payment <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 - Payment Method */}
            {step === 2 && (
              <div style={{
                background: colors.white,
                borderRadius: "24px",
                border: `1px solid ${colors.cream}`,
                padding: "32px"
              }}>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.3rem",
                  color: colors.charcoal,
                  marginBottom: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  <CreditCard size={20} color={colors.olive} />
                  Payment Method
                </h2>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
                  <label style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "16px 20px",
                    border: `1.5px solid ${formData.payment_method === 'COD' ? colors.olive : colors.cream}`,
                    borderRadius: "16px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    background: formData.payment_method === 'COD' ? `rgba(117,133,69,0.05)` : colors.white
                  }}>
                    <input
                      type="radio"
                      name="payment_method"
                      value="COD"
                      checked={formData.payment_method === 'COD'}
                      onChange={handleRadioChange}
                      style={{ width: "18px", height: "18px", cursor: "pointer" }}
                    />
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                      <div style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: `rgba(117,133,69,0.1)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <span style={{ fontSize: "1.3rem" }}>💰</span>
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: colors.charcoal }}>Cash on Delivery</div>
                        <div style={{ fontSize: ".7rem", color: colors.muted }}>Pay when you receive your order</div>
                      </div>
                    </div>
                    {formData.payment_method === 'COD' && <CheckCircle size={18} color={colors.olive} />}
                  </label>
                  
                  <label style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "16px 20px",
                    border: `1.5px solid ${formData.payment_method === 'easypaisa' ? colors.olive : colors.cream}`,
                    borderRadius: "16px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    background: formData.payment_method === 'easypaisa' ? `rgba(117,133,69,0.05)` : colors.white
                  }}>
                    <input
                      type="radio"
                      name="payment_method"
                      value="easypaisa"
                      checked={formData.payment_method === 'easypaisa'}
                      onChange={handleRadioChange}
                      style={{ width: "18px", height: "18px", cursor: "pointer" }}
                    />
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                      <div style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: `rgba(117,133,69,0.1)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <span style={{ fontSize: "1.3rem" }}>📱</span>
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: colors.charcoal }}>EasyPaisa / JazzCash</div>
                        <div style={{ fontSize: ".7rem", color: colors.muted }}>Pay via mobile wallet</div>
                      </div>
                    </div>
                    {formData.payment_method === 'easypaisa' && <CheckCircle size={18} color={colors.olive} />}
                  </label>
                  
                  <label style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "16px 20px",
                    border: `1.5px solid ${formData.payment_method === 'card' ? colors.olive : colors.cream}`,
                    borderRadius: "16px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    background: formData.payment_method === 'card' ? `rgba(117,133,69,0.05)` : colors.white
                  }}>
                    <input
                      type="radio"
                      name="payment_method"
                      value="card"
                      checked={formData.payment_method === 'card'}
                      onChange={handleRadioChange}
                      style={{ width: "18px", height: "18px", cursor: "pointer" }}
                    />
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                      <div style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: `rgba(117,133,69,0.1)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <CreditCard size={22} color={colors.olive} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: colors.charcoal }}>Credit / Debit Card</div>
                        <div style={{ fontSize: ".7rem", color: colors.muted }}>Visa, Mastercard, American Express</div>
                      </div>
                    </div>
                    {formData.payment_method === 'card' && <CheckCircle size={18} color={colors.olive} />}
                  </label>
                </div>
                
                <div style={{ display: "flex", gap: "16px" }}>
                  <button
                    onClick={() => setStep(1)}
                    style={{
                      flex: 1,
                      padding: "14px",
                      background: "transparent",
                      border: `1.5px solid ${colors.cream}`,
                      borderRadius: "30px",
                      fontSize: ".9rem",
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
                    }}
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={processing}
                    style={{
                      flex: 2,
                      background: colors.olive,
                      color: colors.white,
                      border: "none",
                      borderRadius: "30px",
                      padding: "14px",
                      fontSize: ".9rem",
                      fontWeight: 600,
                      cursor: processing ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      transition: "all 0.2s ease",
                      opacity: processing ? 0.7 : 1
                    }}
                    onMouseEnter={(e) => {
                      if (!processing) e.currentTarget.style.background = colors.charcoal;
                    }}
                    onMouseLeave={(e) => {
                      if (!processing) e.currentTarget.style.background = colors.olive;
                    }}
                  >
                    {processing ? (
                      <>
                        <div style={{ width: "18px", height: "18px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                        Processing...
                      </>
                    ) : (
                      <>Place Order • PKR {formatPrice(cart.total)}</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "28px",
              position: "sticky",
              top: "100px"
            }}>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.2rem",
                color: colors.charcoal,
                marginBottom: "20px",
                paddingBottom: "12px",
                borderBottom: `1px solid ${colors.cream}`,
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}>
                <Package size={18} color={colors.olive} />
                Order Summary
              </h3>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px", maxHeight: "300px", overflowY: "auto" }}>
                {cart.items?.map((item: CartItem) => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1 }}>
                      <img
                        src={item.product?.primary_image || 'https://placehold.co/50x50?text=Product'}
                        alt={item.product?.name}
                        style={{
                          width: "48px",
                          height: "48px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          background: colors.ivory
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 500, fontSize: ".8rem", color: colors.charcoal }}>{item.product?.name}</div>
                        <div style={{ fontSize: ".7rem", color: colors.muted }}>Qty: {item.quantity}</div>
                      </div>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: ".85rem", color: colors.olive }}>
                      PKR {formatPrice(item.total_price)}
                    </div>
                  </div>
                ))}
              </div>
              
              <div style={{ borderTop: `1px solid ${colors.cream}`, paddingTop: "16px", marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ color: colors.muted, fontSize: ".85rem" }}>Subtotal</span>
                  <span style={{ color: colors.charcoal, fontSize: ".85rem" }}>PKR {formatPrice(cart.subtotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ color: colors.muted, fontSize: ".85rem" }}>Discount</span>
                  <span style={{ color: colors.terra, fontSize: ".85rem" }}>- PKR {formatPrice(cart.discount_amount)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ color: colors.muted, fontSize: ".85rem" }}>Shipping</span>
                  <span style={{ color: colors.olive, fontSize: ".85rem", fontWeight: 500 }}>Free</span>
                </div>
              </div>
              
              <div style={{
                borderTop: `2px solid ${colors.cream}`,
                paddingTop: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px"
              }}>
                <span style={{ fontWeight: 600, color: colors.charcoal }}>Total</span>
                <span style={{ fontSize: "1.3rem", fontWeight: 700, color: colors.olive }}>
                  PKR {formatPrice(cart.total)}
                </span>
              </div>
              
              {/* Trust Badges */}
              <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "20px",
                flexWrap: "wrap",
                paddingTop: "16px",
                borderTop: `1px solid ${colors.cream}`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Lock size={14} color={colors.olive} />
                  <span style={{ fontSize: ".7rem", color: colors.muted }}>Secure Payment</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Shield size={14} color={colors.olive} />
                  <span style={{ fontSize: ".7rem", color: colors.muted }}>Buyer Protection</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Clock size={14} color={colors.olive} />
                  <span style={{ fontSize: ".7rem", color: colors.muted }}>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .checkout-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </>
  );
}