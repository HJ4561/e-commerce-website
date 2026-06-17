// src/app/account/orders/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { orderAPI, Order, OrdersResponse } from '@/lib/api';
import { Package, Eye, Search, Filter, ChevronDown, ChevronUp, X, Calendar, DollarSign, Truck, Clock, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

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
    loadOrders();
  }, [page]);

  useEffect(() => {
    applyFilters();
  }, [orders, searchTerm, statusFilter, dateRange]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getMyOrders({ page }) as OrdersResponse;
      setOrders(response.results || []);
      setTotalOrders(response.count || 0);
      setTotalPages(Math.ceil((response.count || 0) / 10));
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...orders];
    
    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.order_number.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }
    
    // Date range filter
    if (dateRange.start) {
      filtered = filtered.filter(order => new Date(order.created_at) >= new Date(dateRange.start));
    }
    if (dateRange.end) {
      filtered = filtered.filter(order => new Date(order.created_at) <= new Date(dateRange.end));
    }
    
    setFilteredOrders(filtered);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setDateRange({ start: '', end: '' });
  };

  const getStatusColor = (status: Order['status']) => {
    const colorsMap = {
      pending: { bg: '#fef3c7', text: '#d97706', icon: <Clock size={12} /> },
      confirmed: { bg: '#dbeafe', text: '#2563eb', icon: <CheckCircle size={12} /> },
      shipped: { bg: '#e9d5ff', text: '#9333ea', icon: <Truck size={12} /> },
      delivered: { bg: '#dcfce7', text: '#16a34a', icon: <CheckCircle size={12} /> },
      cancelled: { bg: '#fee2e2', text: '#dc2626', icon: <XCircle size={12} /> },
    };
    return colorsMap[status] || { bg: '#f3f4f6', text: '#6b7280', icon: <RefreshCw size={12} /> };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getOrderStats = () => {
    const stats = {
      total: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      confirmed: orders.filter(o => o.status === 'confirmed').length,
      shipped: orders.filter(o => o.status === 'shipped').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      cancelled: orders.filter(o => o.status === 'cancelled').length,
    };
    return stats;
  };

  const stats = getOrderStats();
  const activeFilterCount = (searchTerm ? 1 : 0) + (statusFilter !== 'all' ? 1 : 0) + (dateRange.start || dateRange.end ? 1 : 0);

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
            }}>ORDER HISTORY</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Track your purchases</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            My <em style={{ color: colors.olive, fontStyle: "italic" }}>Orders</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            View and track all your orders in one place
          </p>
        </div>
      </div>

      {/* Orders Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px" }}>
        
        {/* Stats Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
          gap: "12px",
          marginBottom: "32px"
        }}>
          <div style={{
            background: colors.white,
            borderRadius: "16px",
            border: `1px solid ${colors.cream}`,
            padding: "16px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: colors.charcoal }}>{stats.total}</div>
            <div style={{ fontSize: ".7rem", color: colors.muted }}>Total Orders</div>
          </div>
          <div style={{
            background: colors.white,
            borderRadius: "16px",
            border: `1px solid ${colors.cream}`,
            padding: "16px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#d97706" }}>{stats.pending}</div>
            <div style={{ fontSize: ".7rem", color: colors.muted }}>Pending</div>
          </div>
          <div style={{
            background: colors.white,
            borderRadius: "16px",
            border: `1px solid ${colors.cream}`,
            padding: "16px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#16a34a" }}>{stats.delivered}</div>
            <div style={{ fontSize: ".7rem", color: colors.muted }}>Delivered</div>
          </div>
          <div style={{
            background: colors.white,
            borderRadius: "16px",
            border: `1px solid ${colors.cream}`,
            padding: "16px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#dc2626" }}>{stats.cancelled}</div>
            <div style={{ fontSize: ".7rem", color: colors.muted }}>Cancelled</div>
          </div>
        </div>

        {/* Search and Filters Bar */}
        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "16px" }}>
            <div style={{ flex: 2, minWidth: "200px", position: "relative" }}>
              <Search size={18} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: colors.muted }} />
              <input
                type="text"
                placeholder="Search by order number..."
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
                  <label style={{ fontWeight: 600, display: "block", marginBottom: "8px", color: colors.charcoal, fontSize: ".8rem" }}>Order Status</label>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {[
                      { value: 'all', label: 'All' },
                      { value: 'pending', label: 'Pending' },
                      { value: 'confirmed', label: 'Confirmed' },
                      { value: 'shipped', label: 'Shipped' },
                      { value: 'delivered', label: 'Delivered' },
                      { value: 'cancelled', label: 'Cancelled' },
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
                
                {/* Date Range Filter */}
                <div>
                  <label style={{ fontWeight: 600, display: "block", marginBottom: "8px", color: colors.charcoal, fontSize: ".8rem" }}>Date Range</label>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <input
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                      style={{
                        flex: 1,
                        padding: "8px 12px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "12px",
                        outline: "none",
                        fontSize: ".8rem"
                      }}
                    />
                    <span style={{ color: colors.muted }}>to</span>
                    <input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                      style={{
                        flex: 1,
                        padding: "8px 12px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "12px",
                        outline: "none",
                        fontSize: ".8rem"
                      }}
                    />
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
                📋 {statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
                <X size={12} style={{ cursor: "pointer" }} onClick={() => setStatusFilter('all')} />
              </span>
            )}
            {(dateRange.start || dateRange.end) && (
              <span style={{ background: colors.cream, padding: "4px 12px", borderRadius: "20px", fontSize: ".75rem", display: "flex", alignItems: "center", gap: "6px" }}>
                📅 {dateRange.start || 'Any'} - {dateRange.end || 'Any'}
                <X size={12} style={{ cursor: "pointer" }} onClick={() => setDateRange({ start: '', end: '' })} />
              </span>
            )}
          </div>
        )}

        {/* Results Count */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <p style={{ fontSize: ".85rem", color: colors.muted }}>
            Showing <strong style={{ color: colors.charcoal }}>{filteredOrders.length}</strong> of <strong style={{ color: colors.charcoal }}>{totalOrders}</strong> orders
          </p>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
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
              <Package size={40} color={colors.muted} />
            </div>
            <h3 style={{ fontSize: "1.2rem", color: colors.charcoal, marginBottom: "8px" }}>No orders found</h3>
            <p style={{ color: colors.muted, fontSize: ".85rem" }}>
              {activeFilterCount > 0 ? 'Try changing your filters' : 'Start shopping to see your orders here'}
            </p>
            {activeFilterCount > 0 ? (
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
            ) : (
              <Link href="/products">
                <button style={{
                  marginTop: "20px",
                  padding: "10px 24px",
                  background: colors.charcoal,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  cursor: "pointer",
                  fontSize: ".85rem"
                }}>
                  Start Shopping →
                </button>
              </Link>
            )}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {filteredOrders.map((order) => {
              const statusStyle = getStatusColor(order.status);
              return (
                <div key={order.id} style={{
                  background: colors.white,
                  borderRadius: "20px",
                  border: `1px solid ${colors.cream}`,
                  overflow: "hidden",
                  transition: "all 0.2s ease"
                }}>
                  <div style={{ padding: "20px" }}>
                    {/* Order Header */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "16px" }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "6px" }}>
                          <span style={{ fontWeight: 600, color: colors.charcoal }}>Order #{order.order_number}</span>
                          <span style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            padding: "2px 10px",
                            borderRadius: "20px",
                            fontSize: ".7rem",
                            fontWeight: 500,
                            background: statusStyle.bg,
                            color: statusStyle.text
                          }}>
                            {statusStyle.icon} {order.status}
                          </span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            <Calendar size={12} color={colors.muted} />
                            <span style={{ fontSize: ".75rem", color: colors.muted }}>{formatDate(order.created_at)}</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            <Package size={12} color={colors.muted} />
                            <span style={{ fontSize: ".75rem", color: colors.muted }}>{order.item_count} items</span>
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: "1.3rem", fontWeight: 700, color: colors.olive }}>
                          PKR {order.total_amount?.toLocaleString()}
                        </div>
                        <div style={{ fontSize: ".7rem", color: colors.muted }}>
                          {order.payment_method || 'COD'}
                        </div>
                      </div>
                    </div>
                    
                    {/* Order Items Preview */}
                    {order.items && order.items.length > 0 && (
                      <div style={{
                        marginTop: "12px",
                        paddingTop: "12px",
                        borderTop: `1px solid ${colors.cream}`,
                        display: "flex",
                        gap: "12px",
                        flexWrap: "wrap"
                      }}>
                        {order.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px", background: `rgba(117,133,69,0.05)`, padding: "6px 12px", borderRadius: "30px" }}>
                            <span style={{ fontSize: ".7rem", color: colors.charcoal }}>{item.product_name}</span>
                            <span style={{ fontSize: ".7rem", color: colors.muted }}>x{item.quantity}</span>
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <span style={{ fontSize: ".7rem", color: colors.muted, padding: "6px 12px" }}>
                            +{order.items.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                    
                    {/* Tracking Info */}
                    {order.tracking_number && (
                      <div style={{
                        marginTop: "12px",
                        padding: "8px 12px",
                        background: `rgba(117,133,69,0.05)`,
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px"
                      }}>
                        <Truck size={14} color={colors.olive} />
                        <span style={{ fontSize: ".75rem", color: colors.charcoal }}>Tracking: {order.tracking_number}</span>
                      </div>
                    )}
                    
                    {/* Action Buttons */}
                    <div style={{
                      marginTop: "16px",
                      paddingTop: "16px",
                      borderTop: `1px solid ${colors.cream}`,
                      display: "flex",
                      gap: "12px",
                      flexWrap: "wrap"
                    }}>
                      <Link href={`/account/orders/${order.id}`}>
                        <button style={{
                          padding: "8px 20px",
                          background: colors.charcoal,
                          color: colors.white,
                          border: "none",
                          borderRadius: "30px",
                          fontSize: ".8rem",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          transition: "all 0.2s ease"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                        onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                          <Eye size={14} /> View Details
                        </button>
                      </Link>
                      
                      {order.status === 'pending' && (
                        <button
                          onClick={async () => {
                            if (confirm('Are you sure you want to cancel this order?')) {
                              try {
                                await orderAPI.cancelOrder(order.id);
                                toast.success('Order cancelled');
                                loadOrders();
                              } catch (error) {
                                toast.error('Failed to cancel order');
                              }
                            }
                          }}
                          style={{
                            padding: "8px 20px",
                            background: "transparent",
                            border: `1.5px solid ${colors.terra}`,
                            borderRadius: "30px",
                            fontSize: ".8rem",
                            color: colors.terra,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            transition: "all 0.2s ease"
                          }}
                        >
                          <XCircle size={14} /> Cancel Order
                        </button>
                      )}
                      
                      {order.status === 'delivered' && (
                        <Link href={`/account/returns/new?order=${order.id}`}>
                          <button style={{
                            padding: "8px 20px",
                            background: "transparent",
                            border: `1.5px solid ${colors.cream}`,
                            borderRadius: "30px",
                            fontSize: ".8rem",
                            color: colors.charcoal,
                            cursor: "pointer",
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
                            <RefreshCw size={14} /> Request Return
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && filteredOrders.length > 0 && (
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "32px", flexWrap: "wrap" }}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                padding: "8px 20px",
                border: `1.5px solid ${colors.cream}`,
                borderRadius: "30px",
                background: colors.white,
                cursor: "pointer",
                fontSize: ".85rem",
                opacity: page === 1 ? 0.5 : 1,
                transition: "all 0.2s ease"
              }}
            >
              Previous
            </button>
            <span style={{ padding: "8px 16px", color: colors.charcoal, fontSize: ".85rem" }}>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{
                padding: "8px 20px",
                border: `1.5px solid ${colors.cream}`,
                borderRadius: "30px",
                background: colors.white,
                cursor: "pointer",
                fontSize: ".85rem",
                opacity: page === totalPages ? 0.5 : 1,
                transition: "all 0.2s ease"
              }}
            >
              Next
            </button>
          </div>
        )}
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