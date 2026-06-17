// src/app/complaints/page.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { complaintAPI, orderAPI } from "@/lib/api";
import { AlertTriangle, Send, Package, Mail, Phone, Clock, CheckCircle, XCircle, ArrowLeft, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

interface Complaint {
  id: number;
  order_id?: number;
  order_number?: string;
  type: string;
  message: string;
  status: string;
  created_at: string;
  admin_response?: string;
}

export default function ComplaintsPage() {
  const router = useRouter();
  const [form, setForm] = useState({ 
    orderId: "", 
    type: "delivery", 
    subject: "", 
    description: "" 
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userOrders, setUserOrders] = useState<any[]>([]);
  const [myComplaints, setMyComplaints] = useState<Complaint[]>([]);
  const [showHistory, setShowHistory] = useState(false);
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
      loadUserOrders();
      loadMyComplaints();
    }
  }, []);

  const loadUserOrders = async () => {
    try {
      const response = await orderAPI.getMyOrders({ page: 1 });
      const orders = response.results || [];
      setUserOrders(orders);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const loadMyComplaints = async () => {
    try {
      const response = await complaintAPI.getMyComplaints();
      const complaints = response.results || [];
      setMyComplaints(complaints);
    } catch (error) {
      console.error('Error loading complaints:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.subject || !form.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const complaintData = {
        order_id: form.orderId ? parseInt(form.orderId) : undefined,
        type: form.type,
        message: form.description,
      };
      
      await complaintAPI.submitComplaint(complaintData);
      toast.success('Complaint submitted successfully!');
      setSubmitted(true);
      setForm({ orderId: "", type: "delivery", subject: "", description: "" });
      loadMyComplaints();
      
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error submitting complaint:', error);
      toast.error('Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'open':
        return { bg: '#fee2e2', text: '#dc2626', label: 'Open', icon: <AlertTriangle size={12} /> };
      case 'in_progress':
        return { bg: '#fef3c7', text: '#d97706', label: 'In Progress', icon: <Clock size={12} /> };
      case 'resolved':
        return { bg: '#dcfce7', text: '#16a34a', label: 'Resolved', icon: <CheckCircle size={12} /> };
      case 'closed':
        return { bg: '#f3f4f6', text: '#6b7280', label: 'Closed', icon: <XCircle size={12} /> };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', label: status, icon: <Clock size={12} /> };
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'order': return '📦';
      case 'payment': return '💳';
      case 'product': return '🏷️';
      case 'delivery': return '🚚';
      default: return '📝';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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
            }}>CUSTOMER SUPPORT</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>We're here to help</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Submit a <em style={{ color: colors.olive, fontStyle: "italic" }}>Complaint</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            We take all complaints seriously and will respond within 24 hours.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "48px 28px" }}>
        
        {/* Tab Navigation */}
        <div style={{
          display: "flex",
          gap: "16px",
          marginBottom: "32px",
          borderBottom: `2px solid ${colors.cream}`,
          paddingBottom: "12px"
        }}>
          <button
            onClick={() => setShowHistory(false)}
            style={{
              background: "transparent",
              border: "none",
              padding: "8px 20px",
              fontSize: ".9rem",
              fontWeight: showHistory ? 500 : 600,
              color: showHistory ? colors.muted : colors.olive,
              cursor: "pointer",
              borderBottom: showHistory ? "none" : `2px solid ${colors.olive}`,
              marginBottom: "-14px",
              transition: "all 0.2s ease"
            }}
          >
            Submit Complaint
          </button>
          <button
            onClick={() => setShowHistory(true)}
            style={{
              background: "transparent",
              border: "none",
              padding: "8px 20px",
              fontSize: ".9rem",
              fontWeight: showHistory ? 600 : 500,
              color: showHistory ? colors.olive : colors.muted,
              cursor: "pointer",
              borderBottom: showHistory ? `2px solid ${colors.olive}` : "none",
              marginBottom: "-14px",
              transition: "all 0.2s ease"
            }}
          >
            My Complaints ({myComplaints.length})
          </button>
        </div>

        {/* Submit Complaint Form */}
        {!showHistory && (
          <div style={{
            background: colors.white,
            borderRadius: "28px",
            border: `1px solid ${colors.cream}`,
            padding: "40px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
          }}>
            {/* Success Message */}
            {submitted && (
              <div style={{
                background: `rgba(117,133,69,0.1)`,
                color: colors.olive,
                padding: "14px 20px",
                borderRadius: "16px",
                marginBottom: "28px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: ".85rem"
              }}>
                <CheckCircle size={18} />
                Complaint submitted successfully! We'll respond within 24 hours.
              </div>
            )}

            {/* Not Logged In Warning */}
            {!isLoggedIn && (
              <div style={{
                background: `rgba(232,76,30,0.1)`,
                color: colors.terra,
                padding: "14px 20px",
                borderRadius: "16px",
                marginBottom: "28px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: ".85rem"
              }}>
                <AlertTriangle size={18} />
                Please <Link href="/login" style={{ color: colors.olive, textDecoration: "none" }}>log in</Link> to submit a complaint and track its status.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Order ID Field */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ 
                  display: "block", 
                  marginBottom: "8px", 
                  fontWeight: 600, 
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Related Order (Optional)
                </label>
                <select
                  value={form.orderId}
                  onChange={(e) => setForm({ ...form, orderId: e.target.value })}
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
                >
                  <option value="">Select an order (optional)</option>
                  {userOrders.map((order) => (
                    <option key={order.id} value={order.id}>
                      #{order.order_number} - PKR {order.total_amount?.toLocaleString()} ({formatDate(order.created_at)})
                    </option>
                  ))}
                </select>
              </div>

              {/* Complaint Type */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ 
                  display: "block", 
                  marginBottom: "8px", 
                  fontWeight: 600, 
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Complaint Type *
                </label>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {[
                    { value: 'order', label: '📦 Order Issue' },
                    { value: 'payment', label: '💳 Payment Problem' },
                    { value: 'product', label: '🏷️ Product Defect' },
                    { value: 'delivery', label: '🚚 Delivery Issue' },
                    { value: 'other', label: '📝 Other' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setForm({ ...form, type: option.value })}
                      style={{
                        padding: "10px 20px",
                        background: form.type === option.value ? colors.olive : "transparent",
                        color: form.type === option.value ? colors.white : colors.charcoal,
                        border: `1.5px solid ${form.type === option.value ? colors.olive : colors.cream}`,
                        borderRadius: "30px",
                        fontSize: ".85rem",
                        cursor: "pointer",
                        transition: "all 0.2s ease"
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject Field */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ 
                  display: "block", 
                  marginBottom: "8px", 
                  fontWeight: 600, 
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Subject *
                </label>
                <input
                  type="text"
                  placeholder="Brief summary of your issue"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: `1.5px solid ${colors.cream}`,
                    borderRadius: "14px",
                    outline: "none",
                    fontSize: ".9rem",
                    transition: "all 0.2s ease"
                  }}
                  onFocus={(e) => e.target.style.borderColor = colors.olive}
                  onBlur={(e) => e.target.style.borderColor = colors.cream}
                  required
                />
              </div>

              {/* Description Field */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ 
                  display: "block", 
                  marginBottom: "8px", 
                  fontWeight: 600, 
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Description *
                </label>
                <textarea
                  placeholder="Please provide detailed information about your issue..."
                  rows={6}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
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
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !isLoggedIn}
                style={{
                  width: "100%",
                  background: !isLoggedIn ? colors.muted : colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  padding: "14px",
                  fontSize: ".95rem",
                  fontWeight: 600,
                  cursor: (!isLoggedIn || loading) ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                  opacity: (!isLoggedIn || loading) ? 0.6 : 1
                }}
                onMouseEnter={(e) => {
                  if (isLoggedIn && !loading) e.currentTarget.style.background = colors.olive;
                }}
                onMouseLeave={(e) => {
                  if (isLoggedIn && !loading) e.currentTarget.style.background = colors.charcoal;
                }}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Submit Complaint
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* My Complaints List */}
        {showHistory && (
          <div>
            {myComplaints.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "60px 20px",
                background: colors.white,
                borderRadius: "24px",
                border: `1px solid ${colors.cream}`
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
                  <AlertTriangle size={40} color={colors.muted} />
                </div>
                <h3 style={{ fontSize: "1.2rem", color: colors.charcoal, marginBottom: "8px" }}>No complaints yet</h3>
                <p style={{ color: colors.muted, fontSize: ".85rem" }}>
                  You haven't submitted any complaints. If you have an issue, please submit one above.
                </p>
                <button
                  onClick={() => setShowHistory(false)}
                  style={{
                    marginTop: "20px",
                    padding: "10px 24px",
                    background: colors.charcoal,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontSize: ".85rem"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                  onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
                >
                  Submit a Complaint
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {myComplaints.map((complaint) => {
                  const statusStyle = getStatusBadge(complaint.status);
                  return (
                    <div key={complaint.id} style={{
                      background: colors.white,
                      borderRadius: "20px",
                      border: `1px solid ${colors.cream}`,
                      padding: "24px",
                      transition: "all 0.2s ease"
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                          <span style={{
                            fontSize: "1.2rem"
                          }}>{getTypeIcon(complaint.type)}</span>
                          <div>
                            <div style={{ fontWeight: 600, color: colors.charcoal }}>
                              Complaint #{complaint.id}
                            </div>
                            <div style={{ fontSize: ".75rem", color: colors.muted }}>
                              {complaint.order_number ? `Order #${complaint.order_number}` : 'General Issue'} • {formatDate(complaint.created_at)}
                            </div>
                          </div>
                        </div>
                        <span style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          padding: "4px 12px",
                          borderRadius: "20px",
                          fontSize: ".7rem",
                          fontWeight: 600,
                          background: statusStyle.bg,
                          color: statusStyle.text
                        }}>
                          {statusStyle.icon} {statusStyle.label}
                        </span>
                      </div>
                      
                      <div style={{ marginBottom: "12px" }}>
                        <div style={{ fontWeight: 600, color: colors.charcoal, fontSize: ".9rem", marginBottom: "4px" }}>
                          Subject: {complaint.type}
                        </div>
                        <p style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.5 }}>
                          {complaint.message}
                        </p>
                      </div>
                      
                      {complaint.admin_response && (
                        <div style={{
                          marginTop: "16px",
                          padding: "12px 16px",
                          background: `rgba(117,133,69,0.05)`,
                          borderRadius: "12px",
                          borderLeft: `3px solid ${colors.olive}`
                        }}>
                          <div style={{ fontSize: ".7rem", color: colors.olive, fontWeight: 600, marginBottom: "4px" }}>
                            Admin Response:
                          </div>
                          <p style={{ fontSize: ".8rem", color: colors.charcoal }}>
                            {complaint.admin_response}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Support Contact Info */}
        <div style={{
          marginTop: "48px",
          padding: "32px",
          background: colors.ivory,
          borderRadius: "24px",
          textAlign: "center"
        }}>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.2rem",
            color: colors.charcoal,
            marginBottom: "16px"
          }}>
            Need Immediate Assistance?
          </h3>
          <p style={{ color: colors.muted, fontSize: ".85rem", marginBottom: "20px" }}>
            Our customer support team is available 24/7 to help you with any urgent issues.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Mail size={16} color={colors.olive} />
              <a href="mailto:support@verdana.com" style={{ color: colors.charcoal, textDecoration: "none", fontSize: ".85rem" }}>
                support@verdana.com
              </a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Phone size={16} color={colors.olive} />
              <a href="tel:+1234567890" style={{ color: colors.charcoal, textDecoration: "none", fontSize: ".85rem" }}>
                +1 (234) 567-890
              </a>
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
      `}</style>
    </>
  );
}