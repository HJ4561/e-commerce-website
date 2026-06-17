// src/app/account/support-ticket/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Ticket, Search, AlertCircle, CheckCircle, Clock, MessageCircle, Mail, Phone, ArrowLeft, RefreshCw, User, Send } from 'lucide-react';
import toast from 'react-hot-toast';

interface TicketData {
  id: string;
  subject: string;
  status: string;
  message: string;
  date: string;
  priority?: "low" | "medium" | "high";
  category?: string;
  responses?: Array<{
    message: string;
    date: string;
    isAdmin: boolean;
  }>;
}

export default function AccountSupportTicketPage() {
  const router = useRouter();
  const [ticketId, setTicketId] = useState("");
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recentTickets, setRecentTickets] = useState<TicketData[]>([]);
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
    if (!token) {
      router.push('/login');
      return;
    }
    setIsLoggedIn(true);
    loadRecentTickets();
  }, []);

  const loadRecentTickets = async () => {
    // Mock data - replace with actual API call
    setRecentTickets([
      { id: "TKT-1001", subject: "Order delay", status: "In Progress", message: "We are looking into your issue.", date: "2025-03-14", priority: "medium", category: "order" },
      { id: "TKT-0998", subject: "Payment issue", status: "Resolved", message: "Payment has been refunded.", date: "2025-03-10", priority: "high", category: "payment" },
    ]);
  };

  const fetchTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketId) {
      toast.error("Please enter a ticket number");
      return;
    }

    setLoading(true);
    setError("");
    
    // Simulate API call - replace with actual API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock response
    if (ticketId.toUpperCase().startsWith("TKT-")) {
      setTicket({
        id: ticketId.toUpperCase(),
        subject: "Order Delay - Missing Package",
        status: "In Progress",
        priority: "high",
        category: "order",
        message: "We are looking into your issue. Our team has contacted the shipping carrier. Expect a response within 24 hours.",
        date: "2025-03-14",
        responses: [
          { message: "Thank you for contacting support. We've received your ticket and will respond shortly.", date: "2025-03-14T10:00:00", isAdmin: true },
          { message: "I haven't received my order yet. It's been 10 days!", date: "2025-03-14T09:00:00", isAdmin: false },
        ]
      });
      toast.success("Ticket found");
    } else {
      setError("No ticket found with that ID. Please check and try again.");
      setTicket(null);
      toast.error("Ticket not found");
    }
    
    setLoading(false);
  };

  const getStatusBadge = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'resolved':
      case 'closed':
        return { bg: '#dcfce7', text: '#16a34a', icon: <CheckCircle size={12} />, label: 'Resolved' };
      case 'in progress':
        return { bg: '#fef3c7', text: '#d97706', icon: <Clock size={12} />, label: 'In Progress' };
      case 'open':
        return { bg: '#dbeafe', text: '#2563eb', icon: <MessageCircle size={12} />, label: 'Open' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', icon: <AlertCircle size={12} />, label: status || 'Pending' };
    }
  };

  const getPriorityBadge = (priority?: string) => {
    switch(priority) {
      case 'high':
        return { bg: '#fee2e2', text: '#dc2626', label: 'High Priority' };
      case 'medium':
        return { bg: '#fef3c7', text: '#d97706', label: 'Medium Priority' };
      default:
        return { bg: '#dcfce7', text: '#16a34a', label: 'Low Priority' };
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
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
        padding: "60px 28px 50px" 
      }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: "300px", height: "300px", borderRadius: "50%", background: "rgba(117,133,69,0.05)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: "250px", height: "250px", borderRadius: "50%", background: "rgba(196,164,90,0.04)", pointerEvents: "none" }} />
        
        <div style={{ maxWidth: "1320px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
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
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>24/7 Assistance</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "12px"
          }}>
            Support <em style={{ color: colors.olive, fontStyle: "italic" }}>Ticket</em> Status
          </h1>
          <p style={{ color: colors.muted, fontSize: ".95rem", maxWidth: "550px", margin: "0 auto" }}>
            Track the status of your support tickets and get updates on your inquiries
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Back to Account Link */}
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
            marginBottom: "24px",
            transition: "color 0.2s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
          onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}>
            <ArrowLeft size={16} /> Back to Account
          </button>
        </Link>

        {/* Search Form Card */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "32px",
          marginBottom: "32px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Ticket size={22} color={colors.olive} />
            </div>
            <div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: colors.charcoal }}>Track Your Ticket</h2>
              <p style={{ fontSize: ".75rem", color: colors.muted }}>Enter your ticket number to check status</p>
            </div>
          </div>
          
          <form onSubmit={fetchTicket}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <div style={{ flex: 1, position: "relative" }}>
                <Ticket size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: colors.muted }} />
                <input
                  type="text"
                  placeholder="Enter Ticket Number (e.g., TKT-12345)"
                  value={ticketId}
                  onChange={(e) => setTicketId(e.target.value)}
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
                Track Ticket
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

        {/* Ticket Details */}
        {ticket && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* Ticket Header Card */}
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "28px",
              marginBottom: "24px"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "16px",
                marginBottom: "20px",
                paddingBottom: "16px",
                borderBottom: `1px solid ${colors.cream}`
              }}>
                <div>
                  <div style={{ fontSize: ".7rem", color: colors.muted }}>Ticket Number</div>
                  <div style={{ fontWeight: 700, fontSize: "1rem", color: colors.charcoal }}>{ticket.id}</div>
                </div>
                <div>
                  <div style={{ fontSize: ".7rem", color: colors.muted }}>Status</div>
                  <div style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: ".75rem",
                    fontWeight: 500,
                    background: getStatusBadge(ticket.status).bg,
                    color: getStatusBadge(ticket.status).text
                  }}>
                    {getStatusBadge(ticket.status).icon}
                    {getStatusBadge(ticket.status).label}
                  </div>
                </div>
                {ticket.priority && (
                  <div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Priority</div>
                    <div style={{
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: ".7rem",
                      fontWeight: 600,
                      background: getPriorityBadge(ticket.priority).bg,
                      color: getPriorityBadge(ticket.priority).text
                    }}>
                      {getPriorityBadge(ticket.priority).label}
                    </div>
                  </div>
                )}
                <div>
                  <div style={{ fontSize: ".7rem", color: colors.muted }}>Created</div>
                  <div style={{ fontWeight: 500, color: colors.charcoal }}>{formatDate(ticket.date)}</div>
                </div>
              </div>
              
              <div>
                <div style={{ fontSize: ".7rem", color: colors.muted, marginBottom: "4px" }}>Subject</div>
                <div style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "16px" }}>{ticket.subject}</div>
                
                <div style={{ fontSize: ".7rem", color: colors.muted, marginBottom: "4px" }}>Latest Update</div>
                <div style={{
                  padding: "16px",
                  background: colors.ivory,
                  borderRadius: "16px",
                  color: colors.muted,
                  lineHeight: 1.6,
                  fontSize: ".85rem"
                }}>
                  {ticket.message}
                </div>
              </div>
            </div>

            {/* Conversation Thread */}
            {ticket.responses && ticket.responses.length > 0 && (
              <div style={{
                background: colors.white,
                borderRadius: "24px",
                border: `1px solid ${colors.cream}`,
                padding: "28px",
                marginBottom: "24px"
              }}>
                <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <MessageCircle size={18} color={colors.olive} />
                  Conversation History
                </h3>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {ticket.responses.map((response, index) => (
                    <div key={index} style={{
                      display: "flex",
                      gap: "12px",
                      padding: "16px",
                      background: response.isAdmin ? `rgba(117,133,69,0.05)` : colors.ivory,
                      borderRadius: "16px",
                      borderLeft: response.isAdmin ? `3px solid ${colors.olive}` : `3px solid ${colors.gold}`
                    }}>
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "16px",
                        background: response.isAdmin ? `rgba(117,133,69,0.1)` : `rgba(196,164,90,0.1)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }}>
                        {response.isAdmin ? <User size={14} color={colors.olive} /> : <User size={14} color={colors.gold} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
                          <span style={{ fontWeight: 600, color: response.isAdmin ? colors.olive : colors.gold }}>
                            {response.isAdmin ? "Support Team" : "You"}
                          </span>
                          <span style={{ fontSize: ".7rem", color: colors.muted }}>{formatDateTime(response.date)}</span>
                        </div>
                        <p style={{ fontSize: ".85rem", color: colors.muted, lineHeight: 1.6 }}>{response.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Reply Section */}
            <div style={{
              background: colors.white,
              borderRadius: "24px",
              border: `1px solid ${colors.cream}`,
              padding: "28px"
            }}>
              <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                <MessageCircle size={18} color={colors.olive} />
                Add a Reply
              </h3>
              <textarea
                placeholder="Type your message here..."
                rows={4}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "16px",
                  outline: "none",
                  fontSize: ".85rem",
                  fontFamily: "inherit",
                  resize: "vertical",
                  marginBottom: "16px",
                  transition: "all 0.2s ease"
                }}
                onFocus={(e) => e.target.style.borderColor = colors.olive}
                onBlur={(e) => e.target.style.borderColor = colors.cream}
              />
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  style={{
                    padding: "10px 28px",
                    background: colors.charcoal,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: ".85rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                  onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
                  onClick={() => toast.success("Reply sent! Support will respond shortly.")}
                >
                  <Send size={14} /> Send Reply
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Recent Tickets */}
        {recentTickets.length > 0 && !ticket && (
          <div style={{
            background: colors.white,
            borderRadius: "24px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            marginTop: "32px"
          }}>
            <h3 style={{ fontWeight: 600, color: colors.charcoal, marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Clock size={18} color={colors.olive} />
              Recent Support Tickets
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {recentTickets.map((t) => {
                const statusBadge = getStatusBadge(t.status);
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTicketId(t.id);
                      fetchTicket({ preventDefault: () => {} } as React.FormEvent);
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
                      <div style={{ fontWeight: 600, color: colors.charcoal }}>{t.id}</div>
                      <div style={{ fontSize: ".7rem", color: colors.muted }}>{t.subject}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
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

        {/* Contact Support Section */}
        <div style={{
          marginTop: "40px",
          background: colors.ivory,
          borderRadius: "20px",
          padding: "28px",
          textAlign: "center"
        }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 600, color: colors.charcoal, marginBottom: "8px" }}>Need Immediate Assistance?</h3>
          <p style={{ color: colors.muted, fontSize: ".8rem", marginBottom: "20px" }}>
            Our support team is available 24/7 to help you with urgent issues.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            <a href="tel:+1234567890">
              <button style={{
                padding: "8px 20px",
                background: colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: ".8rem",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
              onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                <Phone size={14} /> Call Support
              </button>
            </a>
            <Link href="/contact">
              <button style={{
                padding: "8px 20px",
                background: "transparent",
                color: colors.charcoal,
                border: `1.5px solid ${colors.cream}`,
                borderRadius: "30px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: ".8rem",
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
                <Mail size={14} /> Email Support
              </button>
            </Link>
          </div>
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