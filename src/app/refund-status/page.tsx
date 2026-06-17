// src/app/refund-status/page.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { returnAPI } from "@/lib/api";
import { Search, RefreshCw, CheckCircle, XCircle, Clock, AlertCircle, ArrowLeft, Calendar, DollarSign, Tag, Info } from "lucide-react";
import toast from "react-hot-toast";

interface RefundStatus {
  id: number;
  order_number: string;
  amount: number;
  status: string;
  reason: string;
  created_at: string;
  resolved_at?: string;
}

export default function RefundStatusPage() {
  const [refundId, setRefundId] = useState("");
  const [status, setStatus] = useState<RefundStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recentRefunds, setRecentRefunds] = useState<RefundStatus[]>([]);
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
      loadRecentRefunds();
    }
  }, []);

  const loadRecentRefunds = async () => {
    try {
      const response = await returnAPI.getMyReturns({ page: 1 });
      const returns = response.results || [];
      setRecentRefunds(returns);
    } catch (error) {
      console.error('Error loading recent refunds:', error);
    }
  };

  const checkStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refundId) {
      toast.error("Please enter a refund ID");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      // Try to get return by ID
      const response = await returnAPI.getReturnDetail(parseInt(refundId));
      setStatus({
        id: response.id,
        order_number: response.order_number,
        amount: response.refund_amount || 0,
        status: response.status,
        reason: response.reason,
        created_at: response.created_at,
        resolved_at: response.resolved_at
      });
    } catch (error) {
      console.error('Error fetching refund status:', error);
      setError("Unable to find refund with that ID. Please check and try again.");
      setStatus(null);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'approved':
        return { bg: '#dcfce7', text: '#16a34a', icon: <CheckCircle size={14} />, label: 'Approved' };
      case 'rejected':
        return { bg: '#fee2e2', text: '#dc2626', icon: <XCircle size={14} />, label: 'Rejected' };
      case 'completed':
        return { bg: '#dbeafe', text: '#2563eb', icon: <RefreshCw size={14} />, label: 'Completed' };
      case 'pending':
      case 'requested':
        return { bg: '#fef3c7', text: '#d97706', icon: <Clock size={14} />, label: 'Pending' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', icon: <AlertCircle size={14} />, label: status || 'Unknown' };
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatAmount = (amount: number) => {
    return amount?.toLocaleString() || '0';
  };

  const getEstimatedCompletion = (status: string, createdAt: string) => {
    if (status === 'completed') return 'Refund already processed';
    if (status === 'approved') return 'Processing refund (5-7 business days)';
    if (status === 'rejected') return 'Refund request rejected';
    
    const created = new Date(createdAt);
    const estimatedDate = new Date(created);
    estimatedDate.setDate(created.getDate() + 7);
    return `Estimated by ${estimatedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;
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
            }}>REFUND TRACKER</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Check your refund status</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Refund <em style={{ color: colors.olive, fontStyle: "italic" }}>Status</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            Enter your refund ID to track the status of your return request
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Search Form Card */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "32px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
        }}>
          <form onSubmit={checkStatus}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: colors.charcoal }}>
              Refund / Return ID
            </label>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <div style={{ flex: 1, position: "relative" }}>
                <Tag size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: colors.muted }} />
                <input
                  type="text"
                  placeholder="Enter your Refund ID (e.g., RMA-12345)"
                  value={refundId}
                  onChange={(e) => setRefundId(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "14px 16px 14px 42px",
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
                  background: loading ? colors.muted : colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  fontSize: ".9rem",
                  fontWeight: 600,
                  cursor: loading ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                  opacity: loading ? 0.7 : 1
                }}
                onMouseEnter={(e) => {
                  if (!loading) e.currentTarget.style.background = colors.olive;
                }}
                onMouseLeave={(e) => {
                  if (!loading) e.currentTarget.style.background = colors.charcoal;
                }}
              >
                {loading ? <RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} /> : <Search size={16} />}
                Check Status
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

        {/* Refund Status Result */}
        {status && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* Status Header Card */}
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "28px",
              marginBottom: "24px"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px", flexWrap: "wrap", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "28px",
                    background: getStatusBadge(status.status).bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {getStatusBadge(status.status).icon}
                  </div>
                  <div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Refund Status</div>
                    <div style={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: getStatusBadge(status.status).text
                    }}>
                      {getStatusBadge(status.status).label}
                    </div>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: ".7rem", color: colors.muted }}>Refund ID</div>
                  <div style={{ fontWeight: 600, color: colors.charcoal }}>#{status.id}</div>
                </div>
              </div>
              
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px",
                paddingTop: "20px",
                borderTop: `1px solid ${colors.cream}`
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <DollarSign size={14} color={colors.muted} />
                    <span style={{ fontSize: ".7rem", color: colors.muted }}>Refund Amount</span>
                  </div>
                  <div style={{ fontSize: "1.2rem", fontWeight: 700, color: colors.olive }}>
                    PKR {formatAmount(status.amount)}
                  </div>
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <Calendar size={14} color={colors.muted} />
                    <span style={{ fontSize: ".7rem", color: colors.muted }}>Request Date</span>
                  </div>
                  <div style={{ fontWeight: 500, color: colors.charcoal }}>
                    {formatDate(status.created_at)}
                  </div>
                </div>
                {status.resolved_at && (
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                      <CheckCircle size={14} color={colors.muted} />
                      <span style={{ fontSize: ".7rem", color: colors.muted }}>Resolved Date</span>
                    </div>
                    <div style={{ fontWeight: 500, color: colors.charcoal }}>
                      {formatDate(status.resolved_at)}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Refund Details Card */}
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "28px",
              marginBottom: "24px"
            }}>
              <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
                <Info size={18} color={colors.olive} />
                Refund Details
              </h3>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Order Number</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>{status.order_number}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Reason for Return</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>{status.reason || "No reason provided"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <span style={{ color: colors.muted }}>Estimated Completion</span>
                  <span style={{ fontWeight: 500, color: colors.olive }}>
                    {getEstimatedCompletion(status.status, status.created_at)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/account/returns">
                <button style={{
                  padding: "12px 28px",
                  background: colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  cursor: "pointer",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                  View All Returns
                </button>
              </Link>
              <Link href="/contact">
                <button style={{
                  padding: "12px 28px",
                  background: "transparent",
                  color: colors.charcoal,
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "30px",
                  cursor: "pointer",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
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
                  Contact Support
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* Recent Refunds Section (Logged In Users) */}
        {isLoggedIn && recentRefunds.length > 0 && !status && (
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            marginTop: "32px"
          }}>
            <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Clock size={18} color={colors.olive} />
              Recent Refund Requests
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {recentRefunds.map((refund) => {
                const statusBadge = getStatusBadge(refund.status);
                return (
                  <button
                    key={refund.id}
                    onClick={() => {
                      setRefundId(refund.id.toString());
                      checkStatus({ preventDefault: () => {} } as React.FormEvent);
                    }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px",
                      background: colors.ivory,
                      borderRadius: "16px",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      textAlign: "left",
                      width: "100%",
                      border: "none"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = `rgba(117,133,69,0.08)`}
                    onMouseLeave={(e) => e.currentTarget.style.background = colors.ivory}
                  >
                    <div>
                      <div style={{ fontWeight: 600, color: colors.charcoal }}>#{refund.id}</div>
                      <div style={{ fontSize: ".7rem", color: colors.muted }}>{formatDate(refund.created_at)}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontWeight: 600, color: colors.olive }}>PKR {formatAmount(refund.amount)}</span>
                      <span style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: ".7rem",
                        fontWeight: 500,
                        background: statusBadge.bg,
                        color: statusBadge.text
                      }}>
                        {statusBadge.icon} {statusBadge.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Help Section */}
        <div style={{
          marginTop: "40px",
          background: colors.ivory,
          borderRadius: "20px",
          padding: "28px",
          textAlign: "center"
        }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Need Help with Your Refund?</h3>
          <p style={{ color: colors.muted, fontSize: ".8rem", marginBottom: "16px" }}>
            If you have any questions about your refund, our support team is here to help.
          </p>
          <Link href="/contact">
            <button style={{
              padding: "10px 24px",
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              cursor: "pointer",
              fontSize: ".8rem",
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