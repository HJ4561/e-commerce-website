// src/app/payment/page.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CreditCard, Lock, Shield, ArrowLeft, CheckCircle, AlertCircle, Smartphone, Wallet } from "lucide-react";
import toast from "react-hot-toast";

export default function PaymentPage() {
  const router = useRouter();
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<"card" | "easypaisa" | "cod">("card");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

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
    // Check if cart exists
    const cart = localStorage.getItem("verdana-cart");
    const guestCart = localStorage.getItem("guest_cart");
    if ((!cart || JSON.parse(cart).length === 0) && (!guestCart || JSON.parse(guestCart).length === 0)) {
      router.push("/cart");
    }
  }, [router]);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value);
    setExpiry(formatted);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (selectedMethod === "card") {
      if (cardNumber.replace(/\s/g, '').length < 16) {
        setError("Please enter a valid 16-digit card number");
        return;
      }
      if (expiry.length < 5) {
        setError("Please enter a valid expiry date");
        return;
      }
      if (cvc.length < 3) {
        setError("Please enter a valid CVC code");
        return;
      }
      if (!cardholderName) {
        setError("Please enter cardholder name");
        return;
      }
    }
    
    setProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Get order details from checkout
    const orderData = localStorage.getItem("pending-order");
    if (orderData) {
      localStorage.setItem("last-order", orderData);
      localStorage.removeItem("pending-order");
    }
    
    // Clear cart
    localStorage.removeItem("verdana-cart");
    localStorage.removeItem("guest_cart");
    window.dispatchEvent(new Event("cart-updated"));
    
    toast.success("Payment successful! Redirecting...");
    router.push("/order-success");
  };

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
            }}>SECURE PAYMENT</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>SSL Encrypted</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Payment <em style={{ color: colors.olive, fontStyle: "italic" }}>Details</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            Complete your purchase securely
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "650px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Note: Redirect to Checkout */}
        <div style={{
          background: `rgba(196,164,90,0.1)`,
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontSize: ".85rem"
        }}>
          <AlertCircle size={18} color={colors.gold} />
          <span style={{ color: colors.charcoal }}>💡 For a complete checkout experience, please use the <Link href="/checkout" style={{ color: colors.olive, fontWeight: 600 }}>Checkout Page</Link> instead.</span>
        </div>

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
            <ArrowLeft size={16} /> Back to Cart
          </button>
        </Link>

        {/* Payment Form Card */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "40px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
        }}>
          
          {/* Payment Method Selector */}
          <div style={{ marginBottom: "32px" }}>
            <label style={{ display: "block", marginBottom: "12px", fontWeight: 600, color: colors.charcoal }}>Select Payment Method</label>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setSelectedMethod("card")}
                style={{
                  flex: 1,
                  padding: "14px",
                  background: selectedMethod === "card" ? colors.olive : "transparent",
                  color: selectedMethod === "card" ? colors.white : colors.charcoal,
                  border: `1.5px solid ${selectedMethod === "card" ? colors.olive : colors.cream}`,
                  borderRadius: "16px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  fontWeight: 600,
                  transition: "all 0.2s ease"
                }}
              >
                <CreditCard size={18} /> Card
              </button>
              <button
                type="button"
                onClick={() => setSelectedMethod("easypaisa")}
                style={{
                  flex: 1,
                  padding: "14px",
                  background: selectedMethod === "easypaisa" ? colors.olive : "transparent",
                  color: selectedMethod === "easypaisa" ? colors.white : colors.charcoal,
                  border: `1.5px solid ${selectedMethod === "easypaisa" ? colors.olive : colors.cream}`,
                  borderRadius: "16px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  fontWeight: 600,
                  transition: "all 0.2s ease"
                }}
              >
                <Smartphone size={18} /> EasyPaisa
              </button>
              <button
                type="button"
                onClick={() => setSelectedMethod("cod")}
                style={{
                  flex: 1,
                  padding: "14px",
                  background: selectedMethod === "cod" ? colors.olive : "transparent",
                  color: selectedMethod === "cod" ? colors.white : colors.charcoal,
                  border: `1.5px solid ${selectedMethod === "cod" ? colors.olive : colors.cream}`,
                  borderRadius: "16px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  fontWeight: 600,
                  transition: "all 0.2s ease"
                }}
              >
                <Wallet size={18} /> Cash on Delivery
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Card Payment Form */}
            {selectedMethod === "card" && (
              <div style={{ animation: "fadeIn 0.3s ease" }}>
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: colors.charcoal }}>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    maxLength={19}
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: "14px",
                      border: `1.5px solid ${colors.cream}`,
                      outline: "none",
                      fontSize: ".9rem",
                      transition: "all 0.2s ease",
                      background: colors.white
                    }}
                    onFocus={(e) => e.target.style.borderColor = colors.olive}
                    onBlur={(e) => e.target.style.borderColor = colors.cream}
                    required
                  />
                </div>
                
                <div style={{ marginBottom: "20px" }}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: colors.charcoal }}>Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="JOHN DOE"
                    value={cardholderName}
                    onChange={(e) => setCardholderName(e.target.value.toUpperCase())}
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: "14px",
                      border: `1.5px solid ${colors.cream}`,
                      outline: "none",
                      fontSize: ".9rem",
                      transition: "all 0.2s ease",
                      background: colors.white,
                      textTransform: "uppercase"
                    }}
                    onFocus={(e) => e.target.style.borderColor = colors.olive}
                    onBlur={(e) => e.target.style.borderColor = colors.cream}
                    required
                  />
                </div>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: colors.charcoal }}>Expiry (MM/YY)</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={handleExpiryChange}
                      maxLength={5}
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        borderRadius: "14px",
                        border: `1.5px solid ${colors.cream}`,
                        outline: "none",
                        fontSize: ".9rem",
                        transition: "all 0.2s ease",
                        background: colors.white
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: colors.charcoal }}>CVC</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                      maxLength={4}
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        borderRadius: "14px",
                        border: `1.5px solid ${colors.cream}`,
                        outline: "none",
                        fontSize: ".9rem",
                        transition: "all 0.2s ease",
                        background: colors.white
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* EasyPaisa Form */}
            {selectedMethod === "easypaisa" && (
              <div style={{ animation: "fadeIn 0.3s ease", textAlign: "center", padding: "20px" }}>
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
                  <Smartphone size={40} color={colors.olive} />
                </div>
                <p style={{ color: colors.muted, marginBottom: "20px" }}>
                  You will be redirected to EasyPaisa to complete your payment securely.
                </p>
                <div style={{
                  padding: "16px",
                  background: colors.ivory,
                  borderRadius: "16px",
                  textAlign: "left"
                }}>
                  <p style={{ fontSize: ".8rem", color: colors.charcoal, marginBottom: "8px" }}>📱 How it works:</p>
                  <ol style={{ fontSize: ".75rem", color: colors.muted, paddingLeft: "20px", lineHeight: 1.6 }}>
                    <li>Click "Pay Now" to proceed</li>
                    <li>Enter your EasyPaisa mobile number</li>
                    <li>Confirm payment via OTP</li>
                    <li>Return to store for confirmation</li>
                  </ol>
                </div>
              </div>
            )}

            {/* COD Form */}
            {selectedMethod === "cod" && (
              <div style={{ animation: "fadeIn 0.3s ease", textAlign: "center", padding: "20px" }}>
                <div style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "40px",
                  background: `rgba(232,76,30,0.1)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px"
                }}>
                  <Wallet size={40} color={colors.terra} />
                </div>
                <p style={{ color: colors.muted, marginBottom: "20px" }}>
                  Pay with cash when your order is delivered.
                </p>
                <div style={{
                  padding: "16px",
                  background: colors.ivory,
                  borderRadius: "16px",
                  textAlign: "left"
                }}>
                  <p style={{ fontSize: ".8rem", color: colors.charcoal, marginBottom: "8px" }}>📦 Important Notes:</p>
                  <ul style={{ fontSize: ".75rem", color: colors.muted, paddingLeft: "20px", lineHeight: 1.6 }}>
                    <li>Have exact change ready for delivery</li>
                    <li>A small COD fee may apply</li>
                    <li>Keep your order number handy</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div style={{
                background: `rgba(232,76,30,0.1)`,
                color: colors.terra,
                padding: "12px 16px",
                borderRadius: "12px",
                marginBottom: "20px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: ".8rem"
              }}>
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={processing}
              style={{
                width: "100%",
                background: processing ? colors.muted : colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "50px",
                padding: "16px",
                fontWeight: 600,
                cursor: processing ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                fontSize: "1rem",
                transition: "all 0.2s ease",
                marginTop: "20px",
                opacity: processing ? 0.7 : 1
              }}
              onMouseEnter={(e) => {
                if (!processing) e.currentTarget.style.background = colors.olive;
              }}
              onMouseLeave={(e) => {
                if (!processing) e.currentTarget.style.background = colors.charcoal;
              }}
            >
              {processing ? (
                <>
                  <div style={{ width: "18px", height: "18px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard size={18} /> Pay Now
                </>
              )}
            </button>

            {/* Security Badge */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginTop: "20px",
              paddingTop: "16px",
              borderTop: `1px solid ${colors.cream}`
            }}>
              <Lock size={14} color={colors.olive} />
              <span style={{ fontSize: ".7rem", color: colors.muted }}>Secure SSL encryption</span>
              <Shield size={14} color={colors.olive} />
              <span style={{ fontSize: ".7rem", color: colors.muted }}>PCI compliant</span>
            </div>
          </form>
        </div>

        {/* Accepted Cards */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
          marginTop: "24px",
          flexWrap: "wrap"
        }}>
          <span style={{ fontSize: ".7rem", color: colors.muted }}>We accept:</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <span style={{ fontSize: ".8rem" }}>💳 Visa</span>
            <span style={{ fontSize: ".8rem" }}>💳 Mastercard</span>
            <span style={{ fontSize: ".8rem" }}>💳 Amex</span>
          </div>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}