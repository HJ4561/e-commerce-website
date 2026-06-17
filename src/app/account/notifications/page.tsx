// src/app/account/notifications/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { notificationAPI, Notification, NotificationsResponse } from '@/lib/api';
import { Bell, Package, Percent, Heart, CheckCircle, Clock, Tag, Truck, CreditCard, Filter, ChevronDown, ChevronUp, X, Trash2, Settings, Archive } from 'lucide-react';
import toast from 'react-hot-toast';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [typeFilter, setTypeFilter] = useState('all'); // all, order, payment, alert, promo, shipping
  const [showFilters, setShowFilters] = useState(false);
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([]);
  const [selectMode, setSelectMode] = useState(false);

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
    loadNotifications();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [notifications, filter, typeFilter]);

  const loadNotifications = async () => {
    try {
      const response = await notificationAPI.getMyNotifications() as NotificationsResponse;
      setNotifications(response.results || []);
    } catch (error) {
      console.error('Error loading notifications:', error);
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...notifications];
    
    // Filter by read status
    if (filter === 'unread') {
      filtered = filtered.filter(n => !n.is_read);
    } else if (filter === 'read') {
      filtered = filtered.filter(n => n.is_read);
    }
    
    // Filter by type
    if (typeFilter !== 'all') {
      filtered = filtered.filter(n => n.type === typeFilter);
    }
    
    setFilteredNotifications(filtered);
  };

  const markAsRead = async (id: number) => {
    try {
      await notificationAPI.markAsRead(id);
      setNotifications(prev =>
        prev.map(n => n.id === id ? { ...n, is_read: true } : n)
      );
      toast.success('Notification marked as read');
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await notificationAPI.markAllAsRead();
      setNotifications(prev =>
        prev.map(n => ({ ...n, is_read: true }))
      );
      toast.success('All notifications marked as read');
    } catch (error) {
      console.error('Error marking all as read:', error);
      toast.error('Failed to mark all as read');
    }
  };

  const deleteNotification = async (id: number) => {
    // Note: This would require a delete endpoint in your API
    // For now, we'll just remove it from state
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.success('Notification removed');
  };

  const deleteSelected = () => {
    setNotifications(prev => prev.filter(n => !selectedNotifications.includes(n.id)));
    setSelectedNotifications([]);
    setSelectMode(false);
    toast.success(`${selectedNotifications.length} notification(s) removed`);
  };

  const toggleSelectNotification = (id: number) => {
    setSelectedNotifications(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setFilter('all');
    setTypeFilter('all');
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'order': return <Package size={18} color={colors.olive} />;
      case 'payment': return <CreditCard size={18} color={colors.olive} />;
      case 'alert': return <Bell size={18} color={colors.terra} />;
      case 'promo': return <Tag size={18} color={colors.gold} />;
      case 'shipping': return <Truck size={18} color={colors.olive} />;
      default: return <Bell size={18} color={colors.muted} />;
    }
  };

  const getTypeBackground = (type: string) => {
    switch(type) {
      case 'order': return `rgba(117,133,69,0.1)`;
      case 'payment': return `rgba(117,133,69,0.1)`;
      case 'alert': return `rgba(232,76,30,0.1)`;
      case 'promo': return `rgba(196,164,90,0.1)`;
      case 'shipping': return `rgba(117,133,69,0.1)`;
      default: return `rgba(138,144,148,0.1)`;
    }
  };

  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;
  const activeFilterCount = (filter !== 'all' ? 1 : 0) + (typeFilter !== 'all' ? 1 : 0);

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
            }}>STAY UPDATED</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Your activity center</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            <em style={{ color: colors.olive, fontStyle: "italic" }}>Notifications</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "500px", margin: "0 auto" }}>
            Stay updated with your orders, payments, and exclusive offers
          </p>
        </div>
      </div>

      {/* Notifications Content */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "48px 28px" }}>
        
        {/* Stats Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "16px",
          marginBottom: "32px"
        }}>
          <div style={{
            background: colors.white,
            borderRadius: "16px",
            border: `1px solid ${colors.cream}`,
            padding: "16px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.charcoal }}>{notifications.length}</div>
            <div style={{ fontSize: ".75rem", color: colors.muted }}>Total</div>
          </div>
          <div style={{
            background: colors.white,
            borderRadius: "16px",
            border: `1px solid ${colors.cream}`,
            padding: "16px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.olive }}>{unreadCount}</div>
            <div style={{ fontSize: ".75rem", color: colors.muted }}>Unread</div>
          </div>
          <div style={{
            background: colors.white,
            borderRadius: "16px",
            border: `1px solid ${colors.cream}`,
            padding: "16px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "1.8rem", fontWeight: 700, color: colors.muted }}>{notifications.length - unreadCount}</div>
            <div style={{ fontSize: ".75rem", color: colors.muted }}>Read</div>
          </div>
        </div>

        {/* Toolbar */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "24px"
        }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => setSelectMode(!selectMode)}
              style={{
                padding: "8px 16px",
                background: selectMode ? colors.olive : "transparent",
                color: selectMode ? colors.white : colors.charcoal,
                border: `1.5px solid ${selectMode ? colors.olive : colors.cream}`,
                borderRadius: "30px",
                fontSize: ".8rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s ease"
              }}
            >
              <CheckCircle size={14} /> {selectMode ? 'Cancel' : 'Select'}
            </button>
            
            {selectMode && selectedNotifications.length > 0 && (
              <button
                onClick={deleteSelected}
                style={{
                  padding: "8px 16px",
                  background: colors.terra,
                  color: colors.white,
                  border: "none",
                  borderRadius: "30px",
                  fontSize: ".8rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                <Trash2 size={14} /> Delete ({selectedNotifications.length})
              </button>
            )}
            
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                style={{
                  padding: "8px 16px",
                  background: "transparent",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "30px",
                  fontSize: ".8rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = colors.olive;
                  e.currentTarget.style.borderColor = colors.olive;
                  e.currentTarget.style.color = colors.white;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = colors.cream;
                  e.currentTarget.style.color = colors.charcoal;
                }}
              >
                <CheckCircle size={14} /> Mark all as read
              </button>
            )}
          </div>
          
          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 20px",
              background: activeFilterCount > 0 ? colors.olive : colors.white,
              color: activeFilterCount > 0 ? colors.white : colors.charcoal,
              border: `1.5px solid ${activeFilterCount > 0 ? colors.olive : colors.cream}`,
              borderRadius: "30px",
              cursor: "pointer",
              fontSize: ".8rem",
              transition: "all 0.2s ease"
            }}
          >
            <Filter size={14} />
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div style={{
            background: colors.white,
            borderRadius: "20px",
            border: `1px solid ${colors.cream}`,
            padding: "24px",
            marginBottom: "24px"
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
              {/* Status Filter */}
              <div>
                <label style={{ fontWeight: 600, display: "block", marginBottom: "8px", color: colors.charcoal, fontSize: ".8rem" }}>Status</label>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {[
                    { value: 'all', label: 'All' },
                    { value: 'unread', label: 'Unread' },
                    { value: 'read', label: 'Read' },
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => setFilter(option.value)}
                      style={{
                        padding: "6px 14px",
                        background: filter === option.value ? colors.olive : "transparent",
                        color: filter === option.value ? colors.white : colors.charcoal,
                        border: `1.5px solid ${filter === option.value ? colors.olive : colors.cream}`,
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
              
              {/* Type Filter */}
              <div>
                <label style={{ fontWeight: 600, display: "block", marginBottom: "8px", color: colors.charcoal, fontSize: ".8rem" }}>Type</label>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {[
                    { value: 'all', label: 'All' },
                    { value: 'order', label: '📦 Orders' },
                    { value: 'payment', label: '💳 Payments' },
                    { value: 'shipping', label: '🚚 Shipping' },
                    { value: 'promo', label: '🎉 Promotions' },
                    { value: 'alert', label: '⚠️ Alerts' },
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => setTypeFilter(option.value)}
                      style={{
                        padding: "6px 12px",
                        background: typeFilter === option.value ? colors.olive : "transparent",
                        color: typeFilter === option.value ? colors.white : colors.charcoal,
                        border: `1.5px solid ${typeFilter === option.value ? colors.olive : colors.cream}`,
                        borderRadius: "20px",
                        fontSize: ".7rem",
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
              <div style={{ marginTop: "16px", textAlign: "right" }}>
                <button
                  onClick={clearFilters}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: colors.terra,
                    fontSize: ".75rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    marginLeft: "auto"
                  }}
                >
                  <X size={12} /> Clear all filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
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
              <Bell size={40} color={colors.muted} />
            </div>
            <h3 style={{ fontSize: "1.2rem", color: colors.charcoal, marginBottom: "8px" }}>No notifications found</h3>
            <p style={{ color: colors.muted, fontSize: ".85rem" }}>
              {activeFilterCount > 0 ? 'Try changing your filters' : 'When you receive notifications, they will appear here'}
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
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => !selectMode && !notification.is_read && markAsRead(notification.id)}
                style={{
                  padding: "20px",
                  borderRadius: "20px",
                  border: `1px solid ${colors.cream}`,
                  background: notification.is_read ? colors.white : colors.ivory,
                  cursor: selectMode ? "default" : (notification.is_read ? "default" : "pointer"),
                  transition: "all 0.2s ease",
                  position: "relative",
                  opacity: selectMode && selectedNotifications.includes(notification.id) ? 0.7 : 1,
                  transform: (!notification.is_read && !selectMode) ? "translateX(0)" : "none"
                }}
                onMouseEnter={(e) => {
                  if (!notification.is_read && !selectMode) {
                    e.currentTarget.style.transform = "translateX(4px)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!notification.is_read && !selectMode) {
                    e.currentTarget.style.transform = "translateX(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }
                }}
              >
                <div style={{ display: "flex", gap: "16px" }}>
                  {/* Select Checkbox */}
                  {selectMode && (
                    <div
                      onClick={() => toggleSelectNotification(notification.id)}
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "6px",
                        border: `2px solid ${selectedNotifications.includes(notification.id) ? colors.olive : colors.cream}`,
                        background: selectedNotifications.includes(notification.id) ? colors.olive : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        flexShrink: 0,
                        marginTop: "14px"
                      }}
                    >
                      {selectedNotifications.includes(notification.id) && <CheckCircle size={14} color={colors.white} />}
                    </div>
                  )}
                  
                  {/* Icon */}
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: getTypeBackground(notification.type),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}>
                    {getTypeIcon(notification.type)}
                  </div>
                  
                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "6px" }}>
                      <h3 style={{ 
                        fontWeight: 600, 
                        color: colors.charcoal,
                        fontSize: "1rem"
                      }}>
                        {notification.title}
                      </h3>
                      {!notification.is_read && !selectMode && (
                        <span style={{
                          background: colors.olive,
                          color: colors.white,
                          fontSize: ".65rem",
                          padding: "2px 8px",
                          borderRadius: "20px",
                          fontWeight: 500
                        }}>
                          New
                        </span>
                      )}
                    </div>
                    <p style={{ color: colors.muted, fontSize: ".85rem", lineHeight: 1.5, marginBottom: "8px" }}>
                      {notification.message}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <Clock size={12} color={colors.muted} />
                        <span style={{ fontSize: ".7rem", color: colors.muted }}>
                          {getRelativeTime(notification.created_at)}
                        </span>
                      </div>
                      <span style={{
                        fontSize: ".65rem",
                        color: colors.muted,
                        textTransform: "capitalize",
                        background: `rgba(138,144,148,0.1)`,
                        padding: "2px 8px",
                        borderRadius: "12px"
                      }}>
                        {notification.type}
                      </span>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  {!selectMode && (
                    <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                      {!notification.is_read && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            markAsRead(notification.id);
                          }}
                          style={{
                            padding: "6px",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            color: colors.muted,
                            borderRadius: "8px"
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = `rgba(117,133,69,0.1)`}
                          onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                        >
                          <CheckCircle size={16} />
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                        style={{
                          padding: "6px",
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                          color: colors.muted,
                          borderRadius: "8px"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors.terra}
                        onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                  
                  {/* Unread dot */}
                  {!notification.is_read && !selectMode && (
                    <div style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: colors.olive,
                      flexShrink: 0,
                      marginTop: "18px"
                    }} />
                  )}
                </div>
              </div>
            ))}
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