// src/app/account/returns/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { returnAPI, orderAPI } from '@/lib/api';
import { 
  RefreshCcw, Truck, Shield, Clock, Package, 
  CheckCircle, XCircle, AlertCircle, ArrowLeft, 
  Plus, Eye, FileText, Calendar, DollarSign
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ReturnItem {
  id: number;
  order_number: string;
  product_name?: string;
  reason: string;
  status: 'requested' | 'approved' | 'rejected' | 'completed';
  refund_amount: number;
  created_at: string;
  resolved_at?: string;
  order_id: number;
}

export default function AccountReturnsPage() {
  const router = useRouter();
  const [returns, setReturns] = useState<ReturnItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState<ReturnItem | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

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
    if (!token) {
      router.push('/login');
      return;
    }
    setIsLoggedIn(true);
    loadReturns();
  }, []);

  const loadReturns = async () => {
    setLoading(true);
    try {
      const response = await returnAPI.getMyReturns({ page: 1 });
      setReturns(response.results || []);
    } catch (error) {
      console.error('Error loading returns:', error);
      toast.error('Failed to load returns');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'requested':
        return { bg: '#fef3c7', text: '#d97706', icon: <Clock size={12} />, label: 'Requested' };
      case 'approved':
        return { bg: '#dbeafe', text: '#2563eb', icon: <CheckCircle size={12} />, label: 'Approved' };
      case 'rejected':
        return { bg: '#fee2e2', text: '#dc2626', icon: <XCircle size={12} />, label: 'Rejected' };
      case 'completed':
        return { bg: '#dcfce7', text: '#16a34a', icon: <CheckCircle size={12} />, label: 'Completed' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', icon: <AlertCircle size={12} />, label: status };
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatPrice = (price: number) => {
    return price?.toLocaleString() || '0';
  };

  const viewReturnDetail = (returnItem: ReturnItem) => {
    setSelectedReturn(returnItem);
    setShowDetailModal(true);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "48px", height: "48px", border: "3px solid #e8f2e6", borderTopColor: colors.olive, borderRadius: "50%", animation: "spin 1s linear infinite" }} />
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
            }}>RETURNS</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Your return requests</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            My <em style={{ color: colors.olive, fontStyle: "italic" }}>Returns</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem" }}>
            {returns.length} {returns.length === 1 ? 'return' : 'returns'} processed
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Back to Account Link */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", marginBottom: "32px" }}>
          <Link href="/account" style={{ textDecoration: "none" }}>
            <button style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "transparent",
              border: "none",
              color: colors.muted,
              fontSize: ".85rem",
              cursor: "pointer",
              transition: "color 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}>
              <ArrowLeft size={16} /> Back to Account
            </button>
          </Link>
          
          <Link href="/return-request">
            <button style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 24px",
              background: colors.olive,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: ".85rem",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.charcoal}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.olive}>
              <Plus size={18} /> New Return Request
            </button>
          </Link>
        </div>

        {/* Returns List */}
        {returns.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "60px 20px",
            background: colors.white,
            borderRadius: "28px",
            border: `1px solid ${colors.cream}`
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "40px",
              background: `rgba(117,133,69,0.08)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px"
            }}>
              <RefreshCcw size={40} color={colors.muted} />
            </div>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 600, color: colors.charcoal, marginBottom: "12px" }}>No return requests</h2>
            <p style={{ color: colors.muted, marginBottom: "28px" }}>
              You haven't submitted any return requests yet.
            </p>
            <Link href="/return-request">
              <button style={{
                padding: "12px 32px",
                background: colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
              onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                <Plus size={18} /> Request a Return
              </button>
            </Link>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "24px"
          }}>
            {returns.map((returnItem) => {
              const statusBadge = getStatusBadge(returnItem.status);
              return (
                <div
                  key={returnItem.id}
                  style={{
                    background: colors.white,
                    borderRadius: "24px",
                    border: `1px solid ${colors.cream}`,
                    padding: "24px",
                    transition: "all 0.3s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.08)"}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}
                  onClick={() => viewReturnDetail(returnItem)}
                >
                  {/* Return Header */}
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "12px",
                    paddingBottom: "12px",
                    borderBottom: `1px solid ${colors.cream}`
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, color: colors.charcoal }}>
                        Return #{returnItem.id}
                      </div>
                      <div style={{ fontSize: ".7rem", color: colors.muted }}>
                        {returnItem.order_number ? `Order #${returnItem.order_number}` : 'Order not found'}
                      </div>
                    </div>
                    <div style={{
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
                    </div>
                  </div>
                  
                  {/* Return Details */}
                  <div style={{ marginBottom: "12px" }}>
                    <div style={{ fontSize: ".8rem", color: colors.muted, marginBottom: "4px" }}>
                      Reason: {returnItem.reason || 'Not specified'}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <Calendar size={12} color={colors.muted} />
                        <span style={{ fontSize: ".7rem", color: colors.muted }}>
                          {formatDate(returnItem.created_at)}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <DollarSign size={12} color={colors.muted} />
                        <span style={{ fontSize: ".7rem", fontWeight: 600, color: colors.olive }}>
                          PKR {formatPrice(returnItem.refund_amount)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* View Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      viewReturnDetail(returnItem);
                    }}
                    style={{
                      width: "100%",
                      padding: "8px",
                      background: "transparent",
                      border: `1px solid ${colors.cream}`,
                      borderRadius: "30px",
                      fontSize: ".75rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "4px",
                      color: colors.muted,
                      transition: "all 0.2s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = colors.olive;
                      e.currentTarget.style.color = colors.olive;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = colors.cream;
                      e.currentTarget.style.color = colors.muted;
                    }}
                  >
                    <Eye size={14} /> View Details
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Return Policy Info */}
        <div style={{
          marginTop: "48px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px"
        }}>
          <div style={{
            background: colors.ivory,
            borderRadius: "16px",
            padding: "20px",
            textAlign: "center"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: colors.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Truck size={22} color={colors.olive} />
            </div>
            <h3 style={{ fontSize: ".85rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Free Return Shipping</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>On domestic orders</p>
          </div>
          
          <div style={{
            background: colors.ivory,
            borderRadius: "16px",
            padding: "20px",
            textAlign: "center"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: colors.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Clock size={22} color={colors.gold} />
            </div>
            <h3 style={{ fontSize: ".85rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>30-Day Returns</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Full refund on unused items</p>
          </div>
          
          <div style={{
            background: colors.ivory,
            borderRadius: "16px",
            padding: "20px",
            textAlign: "center"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "24px",
              background: colors.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px"
            }}>
              <Shield size={22} color={colors.terra} />
            </div>
            <h3 style={{ fontSize: ".85rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Money Back Guarantee</h3>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>No restocking fee</p>
          </div>
        </div>
      </div>

      {/* Return Detail Modal */}
      {showDetailModal && selectedReturn && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2000,
          padding: "20px"
        }} onClick={() => setShowDetailModal(false)}>
          <div style={{
            maxWidth: "550px",
            width: "100%",
            maxHeight: "90vh",
            overflow: "auto",
            background: colors.white,
            borderRadius: "28px",
            position: "relative"
          }} onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div style={{
              padding: "24px",
              background: colors.olive,
              color: colors.white,
              borderRadius: "28px 28px 0 0"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 600, margin: 0 }}>
                    Return #{selectedReturn.id}
                  </h3>
                  <p style={{ fontSize: ".8rem", opacity: 0.8, marginTop: "4px" }}>
                    {selectedReturn.order_number ? `Order #${selectedReturn.order_number}` : 'Order not found'}
                  </p>
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.2)",
                    border: "none",
                    cursor: "pointer",
                    color: colors.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <XCircle size={18} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: "28px" }}>
              <div style={{ display: "grid", gap: "16px" }}>
                {/* Status */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  borderBottom: `1px solid ${colors.cream}`
                }}>
                  <span style={{ color: colors.muted }}>Status</span>
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: ".75rem",
                    fontWeight: 500,
                    background: getStatusBadge(selectedReturn.status).bg,
                    color: getStatusBadge(selectedReturn.status).text
                  }}>
                    {getStatusBadge(selectedReturn.status).icon} {getStatusBadge(selectedReturn.status).label}
                  </span>
                </div>
                
                {/* Reason */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  borderBottom: `1px solid ${colors.cream}`
                }}>
                  <span style={{ color: colors.muted }}>Reason</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal, textAlign: "right", maxWidth: "60%" }}>
                    {selectedReturn.reason || 'Not specified'}
                  </span>
                </div>
                
                {/* Refund Amount */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  borderBottom: `1px solid ${colors.cream}`
                }}>
                  <span style={{ color: colors.muted }}>Refund Amount</span>
                  <span style={{ fontWeight: 700, color: colors.olive }}>
                    PKR {formatPrice(selectedReturn.refund_amount)}
                  </span>
                </div>
                
                {/* Request Date */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "12px",
                  borderBottom: `1px solid ${colors.cream}`
                }}>
                  <span style={{ color: colors.muted }}>Request Date</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>
                    {formatDate(selectedReturn.created_at)}
                  </span>
                </div>
                
                {/* Resolved Date */}
                {selectedReturn.resolved_at && (
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    paddingBottom: "12px",
                    borderBottom: `1px solid ${colors.cream}`
                  }}>
                    <span style={{ color: colors.muted }}>Resolved Date</span>
                    <span style={{ fontWeight: 500, color: colors.charcoal }}>
                      {formatDate(selectedReturn.resolved_at)}
                    </span>
                  </div>
                )}
                
                {/* Estimated Processing Time */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: "8px"
                }}>
                  <span style={{ color: colors.muted }}>Processing Time</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>
                    {selectedReturn.status === 'completed' ? 'Completed' :
                     selectedReturn.status === 'rejected' ? 'Rejected' :
                     selectedReturn.status === 'approved' ? '5-7 business days' :
                     'Pending review'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "12px", marginTop: "24px", paddingTop: "20px", borderTop: `1px solid ${colors.cream}` }}>
                <button
                  onClick={() => setShowDetailModal(false)}
                  style={{
                    flex: 1,
                    padding: "10px",
                    background: colors.charcoal,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontSize: ".85rem",
                    fontWeight: 600,
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                  onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
                >
                  Close
                </button>
                <Link href={`/return-request?order=${selectedReturn.order_id}`} style={{ flex: 1, textDecoration: "none" }}>
                  <button style={{
                    width: "100%",
                    padding: "10px",
                    background: "transparent",
                    border: `1.5px solid ${colors.cream}`,
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontSize: ".85rem",
                    fontWeight: 500,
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
                    New Return
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      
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