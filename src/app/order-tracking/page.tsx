// src/app/order-tracking/page.tsx
"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { orderAPI } from "@/lib/api";
import { Package, MapPin, CheckCircle, Truck, Clock, Calendar, Phone, Mail, AlertCircle, RefreshCw, Copy } from "lucide-react";
import toast from "react-hot-toast";

interface TrackingEvent {
  status: string;
  location: string;
  time: string;
}

interface TrackingInfo {
  order_number: string;
  order_status: string;
  tracking?: {
    tracking_number: string;
    carrier: string;
    current_status: string;
    current_location: string;
    events: TrackingEvent[];
  };
}

export default function OrderTrackingPage() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState("");
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [tracked, setTracked] = useState(false);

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
    const idParam = searchParams.get('id');
    if (idParam) {
      setOrderId(idParam);
      handleTrackOrder(idParam);
    }
  }, [searchParams]);

  const handleTrackOrder = async (id?: string) => {
    const trackingId = id || orderId;
    if (!trackingId) {
      toast.error("Please enter an order ID");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      const response = await orderAPI.trackOrder(Number(trackingId));
      setTrackingInfo(response);
      setTracked(true);
    } catch (error) {
      console.error("Error tracking order:", error);
      setError("Unable to track order. Please check the order ID and try again.");
      toast.error("Failed to track order");
    } finally {
      setLoading(false);
    }
  };

  const copyTrackingNumber = () => {
    if (trackingInfo?.tracking?.tracking_number) {
      navigator.clipboard.writeText(trackingInfo.tracking.tracking_number);
      setCopied(true);
      toast.success("Tracking number copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getStepStatus = (orderStatus: string, stepIndex: number) => {
    const steps = ["pending", "confirmed", "processing", "shipped", "out_for_delivery", "delivered"];
    const currentIndex = steps.indexOf(orderStatus?.toLowerCase() || "pending");
    return stepIndex <= currentIndex;
  };

  const getStepIcon = (stepIndex: number, isActive: boolean) => {
    const icons = [
      <Package size={18} />,
      <Clock size={18} />,
      <Truck size={18} />,
      <MapPin size={18} />,
      <CheckCircle size={18} />
    ];
    return icons[stepIndex];
  };

  const getStatusColor = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'delivered': return { bg: '#dcfce7', text: '#16a34a' };
      case 'shipped': return { bg: '#e9d5ff', text: '#9333ea' };
      case 'out_for_delivery': return { bg: '#fef3c7', text: '#d97706' };
      case 'processing': return { bg: '#dbeafe', text: '#2563eb' };
      default: return { bg: '#f3f4f6', text: '#6b7280' };
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const steps = ["Order Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"];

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
            }}>REAL-TIME</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Track your package</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Track <em style={{ color: colors.olive, fontStyle: "italic" }}>Your Order</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            Enter your order number to get real-time updates on your delivery status
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Tracking Form Card */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "32px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
        }}>
          <form onSubmit={(e) => { e.preventDefault(); handleTrackOrder(); }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <div style={{ flex: 1, position: "relative" }}>
                <input
                  type="text"
                  placeholder="Enter Order ID (e.g., ORD-2026-0001)"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "14px 20px",
                    borderRadius: "30px",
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
              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: "14px 32px",
                  background: colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  fontSize: ".9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                  opacity: loading ? 0.7 : 1
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
              >
                {loading ? <RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} /> : <Truck size={16} />}
                Track Order
              </button>
            </div>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: `rgba(232,76,30,0.1)`,
            color: colors.terra,
            padding: "16px 20px",
            borderRadius: "16px",
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: ".85rem"
          }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Tracking Results */}
        {trackingInfo && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* Order Info Card */}
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "24px",
              marginBottom: "24px"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "16px",
                marginBottom: "16px",
                paddingBottom: "16px",
                borderBottom: `1px solid ${colors.cream}`
              }}>
                <div>
                  <div style={{ fontSize: ".7rem", color: colors.muted, marginBottom: "4px" }}>Order Number</div>
                  <div style={{ fontWeight: 700, fontSize: "1rem", color: colors.charcoal }}>{trackingInfo.order_number}</div>
                </div>
                <div>
                  <div style={{ fontSize: ".7rem", color: colors.muted, marginBottom: "4px" }}>Current Status</div>
                  <div style={{
                    display: "inline-block",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    background: getStatusColor(trackingInfo.order_status).bg,
                    color: getStatusColor(trackingInfo.order_status).text,
                    fontSize: ".8rem",
                    fontWeight: 600,
                    textTransform: "capitalize"
                  }}>
                    {trackingInfo.order_status?.replace('_', ' ') || 'Pending'}
                  </div>
                </div>
              </div>

              {/* Tracking Number */}
              {trackingInfo.tracking && (
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  padding: "12px",
                  background: `rgba(117,133,69,0.05)`,
                  borderRadius: "12px"
                }}>
                  <div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Tracking Number</div>
                    <div style={{ fontWeight: 500, color: colors.charcoal }}>{trackingInfo.tracking.tracking_number}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Carrier</div>
                    <div style={{ fontWeight: 500, color: colors.charcoal, textTransform: "uppercase" }}>{trackingInfo.tracking.carrier}</div>
                  </div>
                  <button
                    onClick={copyTrackingNumber}
                    style={{
                      padding: "6px 14px",
                      background: "transparent",
                      border: `1px solid ${colors.cream}`,
                      borderRadius: "20px",
                      fontSize: ".7rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      color: colors.olive
                    }}
                  >
                    <Copy size={12} /> {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              )}
            </div>

            {/* Tracking Timeline */}
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "32px",
              marginBottom: "24px"
            }}>
              <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "28px", display: "flex", alignItems: "center", gap: "8px" }}>
                <Clock size={18} color={colors.olive} />
                Tracking Timeline
              </h3>
              
              <div style={{ position: "relative" }}>
                {/* Progress Bar Background */}
                <div style={{
                  position: "absolute",
                  top: "20px",
                  left: "0",
                  right: "0",
                  height: "3px",
                  background: colors.cream,
                  borderRadius: "2px"
                }} />
                
                {/* Progress Bar Fill */}
                <div style={{
                  position: "absolute",
                  top: "20px",
                  left: "0",
                  width: `${(steps.findIndex(s => s.toLowerCase().replace(' ', '_') === trackingInfo.order_status?.toLowerCase()) + 1) * 20}%`,
                  height: "3px",
                  background: colors.olive,
                  borderRadius: "2px",
                  transition: "width 0.5s ease"
                }} />
                
                {/* Steps */}
                <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                  {steps.map((step, idx) => {
                    const isActive = getStepStatus(trackingInfo.order_status, idx);
                    return (
                      <div key={step} style={{ textAlign: "center", flex: 1 }}>
                        <div style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "50%",
                          background: isActive ? colors.olive : colors.white,
                          border: `2px solid ${isActive ? colors.olive : colors.cream}`,
                          color: isActive ? colors.white : colors.muted,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          margin: "0 auto 12px",
                          transition: "all 0.3s ease"
                        }}>
                          {getStepIcon(idx, isActive)}
                        </div>
                        <div style={{
                          fontSize: ".7rem",
                          fontWeight: isActive ? 600 : 400,
                          color: isActive ? colors.olive : colors.muted,
                          maxWidth: "80px",
                          margin: "0 auto"
                        }}>
                          {step}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Tracking Events */}
            {trackingInfo.tracking?.events && trackingInfo.tracking.events.length > 0 && (
              <div style={{
                background: colors.white,
                borderRadius: "24px",
                border: `1px solid ${colors.cream}`,
                padding: "32px"
              }}>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <MapPin size={18} color={colors.olive} />
                  Tracking History
                </h3>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {trackingInfo.tracking.events.map((event, idx) => (
                    <div key={idx} style={{
                      display: "flex",
                      gap: "16px",
                      padding: "16px",
                      background: idx === 0 ? `rgba(117,133,69,0.05)` : "transparent",
                      borderRadius: "14px",
                      borderLeft: idx === 0 ? `3px solid ${colors.olive}` : "none"
                    }}>
                      <div style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "20px",
                        background: `rgba(117,133,69,0.1)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }}>
                        {idx === 0 ? <CheckCircle size={18} color={colors.olive} /> : <Clock size={18} color={colors.muted} />}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: colors.charcoal, textTransform: "capitalize" }}>{event.status}</div>
                        {event.location && <div style={{ fontSize: ".75rem", color: colors.muted }}>{event.location}</div>}
                        <div style={{ fontSize: ".7rem", color: colors.muted, marginTop: "4px" }}>{formatDate(event.time)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Need Help Section */}
            <div style={{
              background: colors.ivory,
              borderRadius: "20px",
              padding: "28px",
              textAlign: "center",
              marginTop: "24px"
            }}>
              <h4 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Need Help?</h4>
              <p style={{ color: colors.muted, fontSize: ".8rem", marginBottom: "16px" }}>
                Having trouble tracking your order? Contact our support team.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
                <Link href="/contact">
                  <button style={{
                    padding: "8px 20px",
                    background: colors.charcoal,
                    color: colors.white,
                    border: "none",
                    borderRadius: "25px",
                    fontSize: ".8rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                  onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                    <Mail size={14} /> Contact Support
                  </button>
                </Link>
                <Link href="/faq">
                  <button style={{
                    padding: "8px 20px",
                    background: "transparent",
                    border: `1px solid ${colors.cream}`,
                    borderRadius: "25px",
                    fontSize: ".8rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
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
                    Read FAQ
                  </button>
                </Link>
              </div>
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