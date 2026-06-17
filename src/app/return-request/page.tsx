// src/app/return-request/page.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { returnAPI, orderAPI } from "@/lib/api";
import { Package, AlertCircle, CheckCircle, ArrowLeft, Send, Calendar, Truck, RefreshCcw, Shield, X, Plus, Minus } from "lucide-react";
import toast from "react-hot-toast";

interface Order {
  id: number;
  order_number: string;
  status: string;
  created_at: string;
  total_amount: number;
  items?: Array<{
    id: number;
    product_name: string;
    price: number;
    quantity: number;
  }>;
}

export default function ReturnRequestPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderIdParam = searchParams.get('order');
  
  const [form, setForm] = useState({ 
    orderId: orderIdParam || "", 
    reason: "", 
    details: "" 
  });
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [returnId, setReturnId] = useState<number | null>(null);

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
      loadUserOrders();
    }
  }, []);

  useEffect(() => {
    if (orderIdParam && userOrders.length > 0) {
      const order = userOrders.find(o => o.id === parseInt(orderIdParam));
      if (order) {
        setSelectedOrder(order);
        setForm(prev => ({ ...prev, orderId: orderIdParam }));
      }
    }
  }, [orderIdParam, userOrders]);

  const loadUserOrders = async () => {
    try {
      const response = await orderAPI.getMyOrders({ page: 1 });
      const orders = response.results || [];
      // Filter only delivered orders (eligible for return)
      const eligibleOrders = orders.filter(o => o.status === 'delivered');
      setUserOrders(eligibleOrders);
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Failed to load your orders');
    }
  };

  const loadOrderDetails = async (orderId: number) => {
    try {
      const response = await orderAPI.getOrderDetail(orderId);
      setSelectedOrder(response.order);
    } catch (error) {
      console.error('Error loading order details:', error);
      toast.error('Failed to load order details');
    }
  };

  const handleOrderChange = async (orderId: string) => {
    setForm({ ...form, orderId });
    if (orderId) {
      await loadOrderDetails(parseInt(orderId));
    } else {
      setSelectedOrder(null);
      setSelectedItems([]);
    }
  };

  const toggleItemSelection = (itemId: number) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.orderId) {
      toast.error("Please select an order");
      return;
    }
    if (!form.reason) {
      toast.error("Please select a reason for return");
      return;
    }

    setLoading(true);
    try {
      const returnData = {
        order_id: parseInt(form.orderId),
        reason: form.reason,
        details: form.details
      };
      
      const response = await returnAPI.submitReturn(returnData);
      setReturnId(response.id);
      setSubmitted(true);
      toast.success("Return request submitted successfully!");
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        router.push('/account/returns');
      }, 3000);
    } catch (error) {
      console.error('Error submitting return:', error);
      toast.error('Failed to submit return request');
    } finally {
      setLoading(false);
    }
  };

  const getReasonOptions = [
    { value: "Damaged item", label: "Damaged Item", icon: "⚠️" },
    { value: "Wrong item received", label: "Wrong Item Received", icon: "📦" },
    { value: "Changed mind", label: "Changed Mind", icon: "💭" },
    { value: "Size/fit issue", label: "Size/Fit Issue", icon: "📏" },
    { value: "Quality issue", label: "Quality Issue", icon: "🔍" },
    { value: "Other", label: "Other", icon: "📝" },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
            <Package size={40} color={colors.muted} />
          </div>
          <h2 style={{ fontSize: "1.5rem", color: colors.charcoal, marginBottom: "12px" }}>Please Login to Request Return</h2>
          <p style={{ color: colors.muted, marginBottom: "24px" }}>You need to be logged in to request a return.</p>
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
            }}>RETURN POLICY</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>30-day returns</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Request a <em style={{ color: colors.olive, fontStyle: "italic" }}>Return</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            We offer 30-day returns on most items. Please fill out the form below to initiate your return.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Back to Account Link */}
        <Link href="/account/returns" style={{ textDecoration: "none" }}>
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
            <ArrowLeft size={16} /> Back to Returns
          </button>
        </Link>

        {/* Success Message */}
        {submitted && (
          <div style={{
            background: `rgba(117,133,69,0.1)`,
            color: colors.olive,
            padding: "16px 20px",
            borderRadius: "16px",
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            animation: "fadeIn 0.3s ease"
          }}>
            <CheckCircle size={20} />
            <div>
              <strong>Return request submitted successfully!</strong>
              <p style={{ fontSize: ".8rem", marginTop: "4px" }}>Your return request has been received. We'll process it within 24 hours.</p>
            </div>
          </div>
        )}

        {/* Return Form Card */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
        }}>
          <form onSubmit={handleSubmit}>
            {/* Order Selection */}
            <div style={{ marginBottom: "28px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: colors.charcoal }}>
                Select Order *
              </label>
              <select
                value={form.orderId}
                onChange={(e) => handleOrderChange(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "14px",
                  outline: "none",
                  fontSize: ".9rem",
                  background: colors.white,
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
                onFocus={(e) => e.target.style.borderColor = colors.olive}
                onBlur={(e) => e.target.style.borderColor = colors.cream}
                required
              >
                <option value="">Select an order</option>
                {userOrders.map((order) => (
                  <option key={order.id} value={order.id}>
                    #{order.order_number} - PKR {order.total_amount?.toLocaleString()} ({formatDate(order.created_at)})
                  </option>
                ))}
              </select>
              {userOrders.length === 0 && (
                <p style={{ fontSize: ".7rem", color: colors.terra, marginTop: "8px" }}>
                  No eligible orders found. Only delivered orders can be returned.
                </p>
              )}
            </div>

            {/* Order Details (when selected) */}
            {selectedOrder && (
              <div style={{
                background: colors.ivory,
                borderRadius: "16px",
                padding: "20px",
                marginBottom: "28px",
                animation: "fadeIn 0.3s ease"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
                  <div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Order #{selectedOrder.order_number}</div>
                    <div style={{ fontSize: ".75rem", color: colors.muted }}>Placed on {formatDate(selectedOrder.created_at)}</div>
                  </div>
                  <div style={{
                    padding: "4px 12px",
                    borderRadius: "20px",
                    background: `rgba(34,197,94,0.1)`,
                    color: "#16a34a",
                    fontSize: ".7rem",
                    fontWeight: 600
                  }}>
                    Delivered
                  </div>
                </div>
                
                {selectedOrder.items && selectedOrder.items.length > 0 && (
                  <div>
                    <div style={{ fontSize: ".8rem", fontWeight: 600, color: colors.charcoal, marginBottom: "12px" }}>Select items to return (optional)</div>
                    {selectedOrder.items.map((item) => (
                      <label key={item.id} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "10px",
                        background: colors.white,
                        borderRadius: "12px",
                        marginBottom: "8px",
                        cursor: "pointer",
                        transition: "background 0.2s ease"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = `rgba(117,133,69,0.05)`}
                      onMouseLeave={(e) => e.currentTarget.style.background = colors.white}>
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => toggleItemSelection(item.id)}
                          style={{ width: "18px", height: "18px", cursor: "pointer" }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 500, color: colors.charcoal }}>{item.product_name}</div>
                          <div style={{ fontSize: ".7rem", color: colors.muted }}>Qty: {item.quantity} • PKR {item.price?.toLocaleString()}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Reason Selection */}
            <div style={{ marginBottom: "28px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: colors.charcoal }}>
                Reason for Return *
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
                {getReasonOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setForm({ ...form, reason: option.value })}
                    style={{
                      padding: "12px 16px",
                      background: form.reason === option.value ? colors.olive : "transparent",
                      color: form.reason === option.value ? colors.white : colors.charcoal,
                      border: `1.5px solid ${form.reason === option.value ? colors.olive : colors.cream}`,
                      borderRadius: "12px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: ".8rem",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <span>{option.icon}</span>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Additional Details */}
            <div style={{ marginBottom: "28px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: colors.charcoal }}>
                Additional Details (Optional)
              </label>
              <textarea
                placeholder="Please provide any additional information that might help us process your return faster..."
                rows={4}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "14px",
                  outline: "none",
                  fontSize: ".9rem",
                  fontFamily: "inherit",
                  resize: "vertical",
                  transition: "all 0.2s ease"
                }}
                onFocus={(e) => e.target.style.borderColor = colors.olive}
                onBlur={(e) => e.target.style.borderColor = colors.cream}
              />
            </div>

            {/* Return Policy Info */}
            <div style={{
              background: colors.ivory,
              borderRadius: "16px",
              padding: "16px",
              marginBottom: "28px",
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              justifyContent: "space-around"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Truck size={16} color={colors.olive} />
                <span style={{ fontSize: ".7rem", color: colors.muted }}>Free Return Shipping</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <RefreshCcw size={16} color={colors.olive} />
                <span style={{ fontSize: ".7rem", color: colors.muted }}>30-Day Returns</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Shield size={16} color={colors.olive} />
                <span style={{ fontSize: ".7rem", color: colors.muted }}>Money Back Guarantee</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || userOrders.length === 0}
              style={{
                width: "100%",
                background: (loading || userOrders.length === 0) ? colors.muted : colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "30px",
                padding: "14px",
                fontSize: ".95rem",
                fontWeight: 600,
                cursor: (loading || userOrders.length === 0) ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                opacity: (loading || userOrders.length === 0) ? 0.6 : 1
              }}
              onMouseEnter={(e) => {
                if (!loading && userOrders.length > 0) e.currentTarget.style.background = colors.olive;
              }}
              onMouseLeave={(e) => {
                if (!loading && userOrders.length > 0) e.currentTarget.style.background = colors.charcoal;
              }}
            >
              {loading ? (
                <>
                  <div style={{ width: "18px", height: "18px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={18} /> Submit Return Request
                </>
              )}
            </button>
          </form>
        </div>

        {/* Return Policy Info Card */}
        <div style={{
          marginTop: "32px",
          background: colors.white,
          borderRadius: "20px",
          border: `1px solid ${colors.cream}`,
          padding: "24px"
        }}>
          <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <AlertCircle size={18} color={colors.olive} />
            Return Policy Guidelines
          </h3>
          <ul style={{ color: colors.muted, fontSize: ".8rem", lineHeight: 1.8, paddingLeft: "20px" }}>
            <li>Items must be unused and in original condition</li>
            <li>Original packaging and tags must be intact</li>
            <li>Returns must be initiated within 30 days of delivery</li>
            <li>Refunds will be processed within 5-7 business days after return approval</li>
            <li>Return shipping is free for domestic orders</li>
          </ul>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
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