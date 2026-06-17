// src/app/order-success/page.tsx
"use client";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { orderAPI } from "@/lib/api";
import { CheckCircle, Package, Mail, Calendar, ArrowRight, Truck, Clock, MapPin, Phone, Download, Share2, Printer } from "lucide-react";
import toast from "react-hot-toast";

interface Order {
  id: number;
  order_number: string;
  total_amount: number;
  discount_amount: number;
  status: string;
  payment_method: string;
  shipping_address: string;
  tracking_number?: string;
  created_at: string;
  items: Array<{
    id: number;
    product_name: string;
    price: number;
    quantity: number;
    total_price: number;
  }>;
}

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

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
    const orderId = searchParams.get('id');
    if (orderId) {
      loadOrder(parseInt(orderId));
    } else {
      // Try to get from localStorage as fallback
      const lastOrder = localStorage.getItem("last-order");
      if (lastOrder) {
        setOrder(JSON.parse(lastOrder));
        setLoading(false);
      } else {
        router.push('/account/orders');
      }
    }
  }, [searchParams]);

  const loadOrder = async (id: number) => {
    setLoading(true);
    try {
      const response = await orderAPI.getOrderDetail(id);
      // Normalize response to match local Order interface
      const orderResp = response.order || {};
      const orderData: Order = {
        id: orderResp.id,
        order_number: orderResp.order_number,
        total_amount: orderResp.total_amount,
        discount_amount: (orderResp as any).discount_amount || 0,
        status: orderResp.status,
        payment_method: orderResp.payment_method || '',
        shipping_address: orderResp.shipping_address || '',
        tracking_number: orderResp.tracking_number || undefined,
        created_at: orderResp.created_at,
        items: orderResp.items || [],
      };

      setOrder(orderData);
      // Clear cart after successful order
      localStorage.removeItem("guest_cart");
      localStorage.removeItem("last-order");
    } catch (error) {
      console.error('Error loading order:', error);
      toast.error('Failed to load order details');
      router.push('/account/orders');
    } finally {
      setLoading(false);
    }
  };

  const copyOrderNumber = () => {
    if (order) {
      navigator.clipboard.writeText(order.order_number);
      setCopied(true);
      toast.success('Order number copied!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatPrice = (price: number) => {
    return price?.toLocaleString() || '0';
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return { bg: '#fef3c7', text: '#d97706' };
      case 'confirmed': return { bg: '#dbeafe', text: '#2563eb' };
      case 'shipped': return { bg: '#e9d5ff', text: '#9333ea' };
      case 'delivered': return { bg: '#dcfce7', text: '#16a34a' };
      default: return { bg: '#f3f4f6', text: '#6b7280' };
    }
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

  if (!order) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center" }}>
          <Package size={64} color={colors.muted} style={{ marginBottom: "20px" }} />
          <h2 style={{ fontSize: "1.5rem", color: colors.charcoal, marginBottom: "8px" }}>Order Not Found</h2>
          <p style={{ color: colors.muted, marginBottom: "24px" }}>We couldn't find the order you're looking for.</p>
          <Link href="/account/orders">
            <button style={{ background: colors.charcoal, color: colors.white, border: "none", borderRadius: "30px", padding: "12px 28px", cursor: "pointer" }}>
              View My Orders
            </button>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const statusStyle = getStatusColor(order.status);

  return (
    <>
      <Navbar />
      
      {/* Success Header */}
      <div style={{ 
        background: `linear-gradient(135deg, ${colors.ivory} 0%, ${colors.white} 100%)`,
        padding: "60px 28px 40px",
        textAlign: "center",
        borderBottom: `1px solid ${colors.cream}`
      }}>
        <div style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${colors.olive}20 0%, ${colors.olive}10 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 24px",
          animation: "scaleIn 0.5s ease"
        }}>
          <CheckCircle size={56} color={colors.olive} />
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem,4vw,2.5rem)",
          color: colors.charcoal,
          marginBottom: "12px"
        }}>
          Thank You for Your Order!
        </h1>
        <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "500px", margin: "0 auto" }}>
          Your order has been placed successfully. We'll send you a confirmation email shortly.
        </p>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Order Status Card */}
        <div style={{
          background: colors.white,
          borderRadius: "24px",
          border: `1px solid ${colors.cream}`,
          padding: "24px",
          marginBottom: "32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: statusStyle.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Package size={24} color={statusStyle.text} />
            </div>
            <div>
              <div style={{ fontSize: ".7rem", color: colors.muted }}>Order Status</div>
              <div style={{ fontWeight: 600, color: colors.charcoal, textTransform: "capitalize" }}>{order.status}</div>
            </div>
          </div>
          
          {order.tracking_number && (
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Truck size={20} color={colors.olive} />
              <div>
                <div style={{ fontSize: ".7rem", color: colors.muted }}>Tracking Number</div>
                <div style={{ fontWeight: 500, color: colors.charcoal }}>{order.tracking_number}</div>
              </div>
            </div>
          )}
          
          <Link href={`/track-order?id=${order.id}`}>
            <button style={{
              padding: "8px 20px",
              background: "transparent",
              border: `1.5px solid ${colors.olive}`,
              borderRadius: "30px",
              color: colors.olive,
              fontSize: ".8rem",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.olive;
              e.currentTarget.style.color = colors.white;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = colors.olive;
            }}>
              Track Order
            </button>
          </Link>
        </div>

        {/* Order Details Card */}
        <div style={{
          background: colors.white,
          borderRadius: "24px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "32px"
        }}>
          {/* Order Header */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "24px",
            paddingBottom: "20px",
            borderBottom: `1px solid ${colors.cream}`
          }}>
            <div>
              <div style={{ fontSize: ".7rem", color: colors.muted, letterSpacing: ".1em", marginBottom: "6px" }}>ORDER NUMBER</div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontWeight: 700, fontSize: "1.1rem", color: colors.charcoal }}>{order.order_number}</span>
                <button
                  onClick={copyOrderNumber}
                  style={{
                    padding: "4px 10px",
                    background: `rgba(117,133,69,0.1)`,
                    border: "none",
                    borderRadius: "20px",
                    fontSize: ".7rem",
                    cursor: "pointer",
                    color: colors.olive,
                    transition: "all 0.2s ease"
                  }}
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            <div>
              <div style={{ fontSize: ".7rem", color: colors.muted, letterSpacing: ".1em", marginBottom: "6px" }}>ORDER DATE</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Calendar size={14} color={colors.muted} />
                <span style={{ fontWeight: 500, color: colors.charcoal }}>{formatDate(order.created_at)}</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: ".7rem", color: colors.muted, letterSpacing: ".1em", marginBottom: "6px" }}>TOTAL AMOUNT</div>
              <div style={{ fontWeight: 700, fontSize: "1.1rem", color: colors.olive }}>
                PKR {formatPrice(order.total_amount)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: ".7rem", color: colors.muted, letterSpacing: ".1em", marginBottom: "6px" }}>PAYMENT METHOD</div>
              <div style={{ fontWeight: 500, color: colors.charcoal, textTransform: "capitalize" }}>
                {order.payment_method === 'COD' ? 'Cash on Delivery' : order.payment_method}
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div style={{ marginBottom: "24px" }}>
            <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "16px" }}>Order Items</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {order.items.map((item) => (
                <div key={item.id} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px",
                  background: `rgba(117,133,69,0.03)`,
                  borderRadius: "14px",
                  flexWrap: "wrap",
                  gap: "10px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      background: colors.ivory,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <Package size={18} color={colors.olive} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 500, color: colors.charcoal }}>{item.product_name}</div>
                      <div style={{ fontSize: ".7rem", color: colors.muted }}>Qty: {item.quantity}</div>
                    </div>
                  </div>
                  <div style={{ fontWeight: 600, color: colors.olive }}>
                    PKR {formatPrice(item.total_price)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price Summary */}
          <div style={{
            paddingTop: "20px",
            borderTop: `1px solid ${colors.cream}`
          }}>
            <div style={{ display: "flex", justifyContent: "flex-end", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", width: "250px" }}>
                <span style={{ color: colors.muted }}>Subtotal:</span>
                <span>PKR {formatPrice(order.total_amount + (order.discount_amount || 0))}</span>
              </div>
              {order.discount_amount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", width: "250px" }}>
                  <span style={{ color: colors.muted }}>Discount:</span>
                  <span style={{ color: colors.terra }}>- PKR {formatPrice(order.discount_amount)}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", width: "250px" }}>
                <span style={{ color: colors.muted }}>Shipping:</span>
                <span>Free</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", width: "250px", marginTop: "8px", paddingTop: "8px", borderTop: `1px solid ${colors.cream}` }}>
                <span style={{ fontWeight: 600, color: colors.charcoal }}>Total:</span>
                <span style={{ fontWeight: 700, fontSize: "1.1rem", color: colors.olive }}>PKR {formatPrice(order.total_amount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Address Card */}
        <div style={{
          background: colors.white,
          borderRadius: "24px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "32px"
        }}>
          <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
            <MapPin size={18} color={colors.olive} />
            Shipping Address
          </h3>
          <p style={{ color: colors.muted, lineHeight: 1.6, marginBottom: "16px" }}>
            {order.shipping_address}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Mail size={14} color={colors.muted} />
              <span style={{ fontSize: ".75rem", color: colors.muted }}>customer@example.com</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Phone size={14} color={colors.muted} />
              <span style={{ fontSize: ".75rem", color: colors.muted }}>+92 XXX XXXXXXX</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
          flexWrap: "wrap",
          marginBottom: "40px"
        }}>
          <Link href="/products">
            <button style={{
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "50px",
              padding: "14px 28px",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
              Continue Shopping <ArrowRight size={16} />
            </button>
          </Link>
          <Link href="/account/orders">
            <button style={{
              background: "transparent",
              color: colors.charcoal,
              border: `1.5px solid ${colors.cream}`,
              borderRadius: "50px",
              padding: "14px 28px",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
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
              <Package size={16} /> My Orders
            </button>
          </Link>
          <button style={{
            background: "transparent",
            color: colors.charcoal,
            border: `1.5px solid ${colors.cream}`,
            borderRadius: "50px",
            padding: "14px 28px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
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
            <Printer size={16} /> Print Order
          </button>
        </div>

        {/* Info Boxes */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginBottom: "40px"
        }} className="info-grid-responsive">
          <div style={{ textAlign: "center", padding: "20px" }}>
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
              <Mail size={22} color={colors.olive} />
            </div>
            <p style={{ fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Confirmation Email</p>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Sent to your email</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px" }}>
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
              <Clock size={22} color={colors.gold} />
            </div>
            <p style={{ fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Processing Time</p>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>1-2 business days</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px" }}>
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
              <Truck size={22} color={colors.terra} />
            </div>
            <p style={{ fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Track Your Order</p>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Real-time updates</p>
          </div>
        </div>

        {/* Help Section */}
        <div style={{
          background: colors.ivory,
          borderRadius: "20px",
          padding: "32px",
          textAlign: "center"
        }}>
          <h3 style={{ fontSize: "1.2rem", color: colors.charcoal, marginBottom: "8px" }}>Need Help?</h3>
          <p style={{ color: colors.muted, marginBottom: "20px", fontSize: ".85rem" }}>
            Have questions about your order? Our support team is here to help.
          </p>
          <Link href="/contact">
            <button style={{
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              padding: "10px 28px",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
              Contact Support
            </button>
          </Link>
        </div>
      </div>
      
      <Footer />
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @media (max-width: 700px) {
          .info-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </>
  );
}