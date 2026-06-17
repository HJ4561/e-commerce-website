// src/app/account/payments/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { orderAPI, Order } from '@/lib/api';
import { ArrowLeft, CreditCard, Calendar, DollarSign, Search, Filter, ChevronDown, ChevronUp, X, Download, Eye, CheckCircle, Clock, XCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [filteredPayments, setFilteredPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);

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
    loadPayments();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [payments, searchTerm, statusFilter, methodFilter]);

  const loadPayments = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getMyOrders({ page: 1 }) as { results: Order[] };
      const orders = response.results || [];
      
      // Transform orders into payment records
      const paymentRecords = orders.map(order => ({
        id: order.id,
        transactionId: `TXN-${order.order_number}`,
        orderNumber: order.order_number,
        date: order.created_at,
        amount: order.total_amount,
        method: order.payment_method || 'COD',
        status: order.payment_status || (order.status === 'delivered' ? 'Completed' : 'Pending'),
        orderStatus: order.status,
      }));
      
      setPayments(paymentRecords);
      setFilteredPayments(paymentRecords);
    } catch (error) {
      console.error('Error loading payments:', error);
      toast.error('Failed to load payment history');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...payments];
    
    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(payment => 
        payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(payment => payment.status.toLowerCase() === statusFilter.toLowerCase());
    }
    
    // Method filter
    if (methodFilter !== 'all') {
      filtered = filtered.filter(payment => payment.method.toLowerCase() === methodFilter.toLowerCase());
    }
    
    setFilteredPayments(filtered);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setMethodFilter('all');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatAmount = (amount: number) => {
    return amount?.toLocaleString() || '0';
  };

  const getStatusBadge = (status: string) => {
    switch(status.toLowerCase()) {
      case 'completed':
      case 'paid':
        return { bg: '#dcfce7', text: '#16a34a', icon: <CheckCircle size={12} />, label: 'Completed' };
      case 'pending':
        return { bg: '#fef3c7', text: '#d97706', icon: <Clock size={12} />, label: 'Pending' };
      case 'failed':
        return { bg: '#fee2e2', text: '#dc2626', icon: <XCircle size={12} />, label: 'Failed' };
      case 'refunded':
        return { bg: '#e9d5ff', text: '#9333ea', icon: <RefreshCw size={12} />, label: 'Refunded' };
      default:
        return { bg: '#f3f4f6', text: '#6b7280', icon: <Clock size={12} />, label: status };
    }
  };

  const getMethodIcon = (method: string) => {
    switch(method.toLowerCase()) {
      case 'cod':
        return '💰';
      case 'card':
        return '💳';
      case 'easypaisa':
        return '📱';
      default:
        return '💵';
    }
  };

  const getPaymentStats = () => {
    const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
    const completedAmount = payments.filter(p => p.status === 'Completed').reduce((sum, p) => sum + p.amount, 0);
    const pendingAmount = payments.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0);
    return { totalAmount, completedAmount, pendingAmount, count: payments.length };
  };

  const stats = getPaymentStats();
  const activeFilterCount = (searchTerm ? 1 : 0) + (statusFilter !== 'all' ? 1 : 0) + (methodFilter !== 'all' ? 1 : 0);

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
            }}>FINANCIAL</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Payment history</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Payment <em style={{ color: colors.olive, fontStyle: "italic" }}>History</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            Track all your transactions and payment records
          </p>
        </div>
      </div>

      {/* Payment History Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px" }}>
        
        {/* Back Button */}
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

        {/* Stats Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginBottom: "32px"
        }}>
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <DollarSign size={24} color={colors.olive} />
            </div>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.charcoal }}>PKR {stats.totalAmount.toLocaleString()}</div>
              <div style={{ fontSize: ".7rem", color: colors.muted }}>Total Spent</div>
            </div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: `rgba(22,163,74,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <CheckCircle size={24} color="#16a34a" />
            </div>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#16a34a" }}>PKR {stats.completedAmount.toLocaleString()}</div>
              <div style={{ fontSize: ".7rem", color: colors.muted }}>Completed</div>
            </div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: `rgba(217,119,6,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Clock size={24} color="#d97706" />
            </div>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#d97706" }}>PKR {stats.pendingAmount.toLocaleString()}</div>
              <div style={{ fontSize: ".7rem", color: colors.muted }}>Pending</div>
            </div>
          </div>
          
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px"
          }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: `rgba(138,144,148,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <CreditCard size={24} color={colors.muted} />
            </div>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.charcoal }}>{stats.count}</div>
              <div style={{ fontSize: ".7rem", color: colors.muted }}>Transactions</div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "16px" }}>
            <div style={{ flex: 2, minWidth: "200px", position: "relative" }}>
              <Search size={18} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: colors.muted }} />
              <input
                type="text"
                placeholder="Search by transaction ID or order number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 44px",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "30px",
                  outline: "none",
                  fontSize: ".85rem",
                  transition: "all 0.2s ease"
                }}
                onFocus={(e) => e.target.style.borderColor = colors.olive}
                onBlur={(e) => e.target.style.borderColor = colors.cream}
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 24px",
                background: activeFilterCount > 0 ? colors.olive : colors.white,
                color: activeFilterCount > 0 ? colors.white : colors.charcoal,
                border: `1.5px solid ${activeFilterCount > 0 ? colors.olive : colors.cream}`,
                borderRadius: "30px",
                cursor: "pointer",
                fontSize: ".85rem",
                transition: "all 0.2s ease"
              }}
            >
              <Filter size={16} />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
          
          {/* Filters Panel */}
          {showFilters && (
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              padding: "24px",
              marginTop: "16px"
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
                {/* Status Filter */}
                <div>
                  <label style={{ fontWeight: 600, display: "block", marginBottom: "8px", color: colors.charcoal, fontSize: ".8rem" }}>Payment Status</label>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {[
                      { value: 'all', label: 'All' },
                      { value: 'completed', label: 'Completed' },
                      { value: 'pending', label: 'Pending' },
                      { value: 'failed', label: 'Failed' },
                      { value: 'refunded', label: 'Refunded' },
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => setStatusFilter(option.value)}
                        style={{
                          padding: "6px 14px",
                          background: statusFilter === option.value ? colors.olive : "transparent",
                          color: statusFilter === option.value ? colors.white : colors.charcoal,
                          border: `1.5px solid ${statusFilter === option.value ? colors.olive : colors.cream}`,
                          borderRadius: "20px",
                          fontSize: ".75rem",
                          cursor: "pointer",
                          transition: "all 0.2s ease"
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Method Filter */}
                <div>
                  <label style={{ fontWeight: 600, display: "block", marginBottom: "8px", color: colors.charcoal, fontSize: ".8rem" }}>Payment Method</label>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {[
                      { value: 'all', label: 'All' },
                      { value: 'cod', label: '💰 COD' },
                      { value: 'card', label: '💳 Card' },
                      { value: 'easypaisa', label: '📱 EasyPaisa' },
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => setMethodFilter(option.value)}
                        style={{
                          padding: "6px 14px",
                          background: methodFilter === option.value ? colors.olive : "transparent",
                          color: methodFilter === option.value ? colors.white : colors.charcoal,
                          border: `1.5px solid ${methodFilter === option.value ? colors.olive : colors.cream}`,
                          borderRadius: "20px",
                          fontSize: ".75rem",
                          cursor: "pointer",
                          transition: "all 0.2s ease"
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Clear Filters */}
              {activeFilterCount > 0 && (
                <div style={{ marginTop: "20px", textAlign: "right" }}>
                  <button
                    onClick={clearFilters}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: colors.terra,
                      fontSize: ".8rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      marginLeft: "auto"
                    }}
                  >
                    <X size={14} /> Clear all filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Active Filters Display */}
        {activeFilterCount > 0 && (
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
            {searchTerm && (
              <span style={{ background: colors.cream, padding: "4px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px" }}>
                🔍 "{searchTerm}"
                <X size={12} style={{ cursor: "pointer" }} onClick={() => setSearchTerm('')} />
              </span>
            )}
            {statusFilter !== 'all' && (
              <span style={{ background: colors.cream, padding: "4px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px" }}>
                💳 {statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
                <X size={12} style={{ cursor: "pointer" }} onClick={() => setStatusFilter('all')} />
              </span>
            )}
            {methodFilter !== 'all' && (
              <span style={{ background: colors.cream, padding: "4px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px" }}>
                {methodFilter === 'cod' ? '💰 COD' : methodFilter === 'card' ? '💳 Card' : '📱 EasyPaisa'}
                <X size={12} style={{ cursor: "pointer" }} onClick={() => setMethodFilter('all')} />
              </span>
            )}
          </div>
        )}

        {/* Results Count */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <p style={{ fontSize: ".85rem", color: colors.muted }}>
            Showing <strong style={{ color: colors.charcoal }}>{filteredPayments.length}</strong> transactions
          </p>
        </div>

        {/* Payment Table - Desktop */}
        {filteredPayments.length === 0 ? (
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
              <CreditCard size={40} color={colors.muted} />
            </div>
            <h3 style={{ fontSize: "1.2rem", color: colors.charcoal, marginBottom: "8px" }}>No payment records found</h3>
            <p style={{ color: colors.muted, fontSize: ".85rem" }}>
              {activeFilterCount > 0 ? 'Try changing your filters' : 'Your payment history will appear here'}
            </p>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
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
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div style={{
              background: colors.white,
              borderRadius: "20px",
              border: `1px solid ${colors.cream}`,
              overflow: "hidden",
              display: "block"
            }}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: colors.ivory }}>
                      <th style={{ padding: "16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Transaction ID</th>
                      <th style={{ padding: "16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Order #</th>
                      <th style={{ padding: "16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Date</th>
                      <th style={{ padding: "16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Amount</th>
                      <th style={{ padding: "16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Method</th>
                      <th style={{ padding: "16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Status</th>
                      <th style={{ padding: "16px", textAlign: "left", fontSize: ".8rem", fontWeight: 600, color: colors.charcoal }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPayments.map((payment) => {
                      const statusStyle = getStatusBadge(payment.status);
                      return (
                        <tr key={payment.id} style={{ borderTop: `1px solid ${colors.cream}` }}>
                          <td style={{ padding: "16px", fontSize: ".85rem", fontWeight: 500, color: colors.charcoal }}>{payment.transactionId}</td>
                          <td style={{ padding: "16px", fontSize: ".85rem", color: colors.muted }}>{payment.orderNumber}</td>
                          <td style={{ padding: "16px", fontSize: ".85rem", color: colors.muted }}>{formatDate(payment.date)}</td>
                          <td style={{ padding: "16px", fontSize: ".9rem", fontWeight: 600, color: colors.olive }}>PKR {formatAmount(payment.amount)}</td>
                          <td style={{ padding: "16px", fontSize: ".85rem", color: colors.muted, display: "flex", alignItems: "center", gap: "6px" }}>
                            <span>{getMethodIcon(payment.method)}</span> {payment.method.toUpperCase()}
                          </td>
                          <td style={{ padding: "16px" }}>
                            <span style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              padding: "4px 10px",
                              borderRadius: "20px",
                              fontSize: ".7rem",
                              fontWeight: 500,
                              background: statusStyle.bg,
                              color: statusStyle.text
                            }}>
                              {statusStyle.icon} {statusStyle.label}
                            </span>
                          </td>
                          <td style={{ padding: "16px" }}>
                            <button
                              onClick={() => setSelectedPayment(payment)}
                              style={{
                                padding: "6px 12px",
                                background: "transparent",
                                border: `1px solid ${colors.cream}`,
                                borderRadius: "20px",
                                fontSize: ".7rem",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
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
                              <Eye size={12} /> View
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card View */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {filteredPayments.map((payment) => {
                const statusStyle = getStatusBadge(payment.status);
                return (
                  <div key={payment.id} style={{
                    background: colors.white,
                    borderRadius: "20px",
                    border: `1px solid ${colors.cream}`,
                    padding: "16px"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                      <div>
                        <div style={{ fontWeight: 600, color: colors.charcoal, fontSize: ".9rem" }}>{payment.transactionId}</div>
                        <div style={{ fontSize: ".75rem", color: colors.muted }}>{payment.orderNumber}</div>
                      </div>
                      <div style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.olive }}>PKR {formatAmount(payment.amount)}</div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Calendar size={12} color={colors.muted} />
                        <span style={{ fontSize: ".7rem", color: colors.muted }}>{formatDate(payment.date)}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <span>{getMethodIcon(payment.method)}</span>
                        <span style={{ fontSize: ".7rem", color: colors.muted }}>{payment.method.toUpperCase()}</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px", paddingTop: "12px", borderTop: `1px solid ${colors.cream}` }}>
                      <span style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: ".7rem",
                        fontWeight: 500,
                        background: statusStyle.bg,
                        color: statusStyle.text
                      }}>
                        {statusStyle.icon} {statusStyle.label}
                      </span>
                      <button
                        onClick={() => setSelectedPayment(payment)}
                        style={{
                          padding: "6px 12px",
                          background: "transparent",
                          border: `1px solid ${colors.cream}`,
                          borderRadius: "20px",
                          fontSize: ".7rem",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px"
                        }}
                      >
                        <Eye size={12} /> Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Payment Detail Modal */}
      {selectedPayment && (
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
        }} onClick={() => setSelectedPayment(null)}>
          <div style={{
            maxWidth: "500px",
            width: "100%",
            background: colors.white,
            borderRadius: "24px",
            overflow: "hidden",
            position: "relative"
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{
              padding: "24px",
              background: colors.olive,
              color: colors.white
            }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 600, margin: 0 }}>Payment Details</h3>
              <p style={{ fontSize: ".8rem", opacity: 0.8, marginTop: "4px" }}>Transaction #{selectedPayment.transactionId}</p>
            </div>
            
            <div style={{ padding: "24px" }}>
              <div style={{ display: "grid", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Order Number</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>{selectedPayment.orderNumber}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Transaction ID</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>{selectedPayment.transactionId}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Date</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>{formatDate(selectedPayment.date)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Amount</span>
                  <span style={{ fontSize: "1.1rem", fontWeight: 700, color: colors.olive }}>PKR {formatAmount(selectedPayment.amount)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Payment Method</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>{selectedPayment.method.toUpperCase()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Payment Status</span>
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: ".75rem",
                    background: getStatusBadge(selectedPayment.status).bg,
                    color: getStatusBadge(selectedPayment.status).text
                  }}>
                    {getStatusBadge(selectedPayment.status).icon} {getStatusBadge(selectedPayment.status).label}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: `1px solid ${colors.cream}` }}>
                  <span style={{ color: colors.muted }}>Order Status</span>
                  <span style={{ fontWeight: 500, color: colors.charcoal }}>{selectedPayment.orderStatus}</span>
                </div>
              </div>
              
              <button
                onClick={() => setSelectedPayment(null)}
                style={{
                  width: "100%",
                  marginTop: "24px",
                  padding: "12px",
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
        @media (max-width: 768px) {
          .desktop-table {
            display: none;
          }
        }
        @media (min-width: 769px) {
          .mobile-cards {
            display: none;
          }
        }
      `}</style>
    </>
  );
}