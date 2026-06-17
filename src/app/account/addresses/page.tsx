// src/app/account/addresses/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Plus, Edit2, Trash2, MapPin, Home, Building, Package, CheckCircle, XCircle, X, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

interface Address {
  id: number;
  type: 'home' | 'work' | 'other';
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  is_default: boolean;
  created_at: string;
}

export default function AddressesPage() {
  const router = useRouter();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    type: 'home' as 'home' | 'work' | 'other',
    name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'PK',
    phone: '',
    is_default: false,
  });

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
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      // const response = await addressAPI.getMyAddresses();
      // setAddresses(response.data || []);
      
      // Mock data for demonstration
      setAddresses([
        {
          id: 1,
          type: 'home',
          name: 'John Doe',
          address: '123 Main Street',
          city: 'Lahore',
          state: 'Punjab',
          zip: '54000',
          country: 'PK',
          phone: '+92 300 1234567',
          is_default: true,
          created_at: '2026-01-15T10:00:00Z',
        },
        {
          id: 2,
          type: 'work',
          name: 'John Doe',
          address: '456 Office Tower, Gulberg',
          city: 'Lahore',
          state: 'Punjab',
          zip: '54000',
          country: 'PK',
          phone: '+92 300 7654321',
          is_default: false,
          created_at: '2026-02-20T14:30:00Z',
        },
      ]);
    } catch (error) {
      console.error('Error loading addresses:', error);
      toast.error('Failed to load addresses');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async () => {
    if (!formData.name || !formData.address || !formData.city || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      // Mock API call - replace with actual
      // await addressAPI.createAddress(formData);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Address added successfully');
      setShowModal(false);
      resetForm();
      loadAddresses();
    } catch (error) {
      console.error('Error adding address:', error);
      toast.error('Failed to add address');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateAddress = async () => {
    if (!formData.name || !formData.address || !formData.city || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      // Mock API call - replace with actual
      // await addressAPI.updateAddress(editingAddress!.id, formData);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Address updated successfully');
      setEditingAddress(null);
      setShowModal(false);
      resetForm();
      loadAddresses();
    } catch (error) {
      console.error('Error updating address:', error);
      toast.error('Failed to update address');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAddress = async (id: number, name: string) => {
    if (!confirm(`Delete "${name}" address? This action cannot be undone.`)) return;

    try {
      // Mock API call - replace with actual
      // await addressAPI.deleteAddress(id);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Address deleted');
      loadAddresses();
    } catch (error) {
      console.error('Error deleting address:', error);
      toast.error('Failed to delete address');
    }
  };

  const handleSetDefault = async (id: number) => {
    try {
      // Mock API call - replace with actual
      // await addressAPI.setDefaultAddress(id);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Default address updated');
      loadAddresses();
    } catch (error) {
      console.error('Error setting default address:', error);
      toast.error('Failed to update default address');
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'home',
      name: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      country: 'PK',
      phone: '',
      is_default: false,
    });
  };

  const openAddModal = () => {
    resetForm();
    setEditingAddress(null);
    setShowModal(true);
  };

  const openEditModal = (address: Address) => {
    setEditingAddress(address);
    setFormData({
      type: address.type,
      name: address.name,
      address: address.address,
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country,
      phone: address.phone,
      is_default: address.is_default,
    });
    setShowModal(true);
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'home': return <Home size={18} color={colors.olive} />;
      case 'work': return <Building size={18} color={colors.gold} />;
      default: return <MapPin size={18} color={colors.muted} />;
    }
  };

  const getTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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
            }}>MY ADDRESSES</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Manage your locations</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Shipping <em style={{ color: colors.olive, fontStyle: "italic" }}>Addresses</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem" }}>
            {addresses.length} {addresses.length === 1 ? 'address' : 'addresses'} saved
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
          
          <button
            onClick={openAddModal}
            style={{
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
            onMouseLeave={(e) => e.currentTarget.style.background = colors.olive}
          >
            <Plus size={18} /> Add New Address
          </button>
        </div>

        {/* Addresses Grid */}
        {addresses.length === 0 ? (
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
              <MapPin size={40} color={colors.muted} />
            </div>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 600, color: colors.charcoal, marginBottom: "12px" }}>No addresses saved</h2>
            <p style={{ color: colors.muted, marginBottom: "28px" }}>
              Add your first shipping address to make checkout faster.
            </p>
            <button
              onClick={openAddModal}
              style={{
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
              onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
            >
              <Plus size={18} /> Add Address
            </button>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "24px"
          }}>
            {addresses.map((address) => (
              <div
                key={address.id}
                style={{
                  background: colors.white,
                  borderRadius: "24px",
                  border: address.is_default ? `2px solid ${colors.olive}` : `1px solid ${colors.cream}`,
                  padding: "24px",
                  position: "relative",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.08)"}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = "none"}
              >
                {/* Default Badge */}
                {address.is_default && (
                  <div style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "4px 12px",
                    background: `rgba(117,133,69,0.1)`,
                    borderRadius: "20px",
                    fontSize: ".65rem",
                    fontWeight: 600,
                    color: colors.olive
                  }}>
                    <CheckCircle size={12} /> Default
                  </div>
                )}
                
                {/* Address Type */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "12px"
                }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: `rgba(117,133,69,0.08)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {getTypeIcon(address.type)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: colors.charcoal }}>{getTypeLabel(address.type)}</div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Added {formatDate(address.created_at)}</div>
                  </div>
                </div>
                
                {/* Address Details */}
                <div style={{
                  padding: "12px 0",
                  borderTop: `1px solid ${colors.cream}`,
                  borderBottom: `1px solid ${colors.cream}`,
                  marginBottom: "16px"
                }}>
                  <div style={{ fontWeight: 500, color: colors.charcoal, marginBottom: "4px" }}>{address.name}</div>
                  <div style={{ fontSize: ".85rem", color: colors.muted, lineHeight: 1.6 }}>
                    {address.address}<br />
                    {address.city}, {address.state} {address.zip}<br />
                    {address.country}
                  </div>
                  <div style={{ fontSize: ".8rem", color: colors.muted, marginTop: "8px" }}>
                    📞 {address.phone}
                  </div>
                </div>
                
                {/* Actions */}
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {!address.is_default && (
                    <button
                      onClick={() => handleSetDefault(address.id)}
                      style={{
                        padding: "6px 14px",
                        background: "transparent",
                        border: `1px solid ${colors.cream}`,
                        borderRadius: "20px",
                        fontSize: ".7rem",
                        cursor: "pointer",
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
                      Set as Default
                    </button>
                  )}
                  <button
                    onClick={() => openEditModal(address)}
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
                      color: colors.muted,
                      transition: "all 0.2s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = colors.gold;
                      e.currentTarget.style.color = colors.gold;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = colors.cream;
                      e.currentTarget.style.color = colors.muted;
                    }}
                  >
                    <Edit2 size={12} /> Edit
                  </button>
                  <button
                    onClick={() => handleDeleteAddress(address.id, address.name)}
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
                      color: colors.muted,
                      transition: "all 0.2s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = colors.terra;
                      e.currentTarget.style.color = colors.terra;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = colors.cream;
                      e.currentTarget.style.color = colors.muted;
                    }}
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Address Modal */}
      {showModal && (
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
        }} onClick={() => setShowModal(false)}>
          <div style={{
            maxWidth: "600px",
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
                    {editingAddress ? 'Edit Address' : 'Add New Address'}
                  </h3>
                  <p style={{ fontSize: ".8rem", opacity: 0.8, marginTop: "4px" }}>
                    {editingAddress ? 'Update your shipping address' : 'Add a new shipping address'}
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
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
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Form */}
            <div style={{ padding: "28px" }}>
              <div style={{ display: "grid", gap: "20px" }}>
                {/* Address Type */}
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                    Address Type *
                  </label>
                  <div style={{ display: "flex", gap: "12px" }}>
                    {[
                      { value: 'home', label: '🏠 Home' },
                      { value: 'work', label: '🏢 Work' },
                      { value: 'other', label: '📍 Other' },
                    ].map(option => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, type: option.value as any })}
                        style={{
                          flex: 1,
                          padding: "10px",
                          background: formData.type === option.value ? colors.olive : "transparent",
                          color: formData.type === option.value ? colors.white : colors.charcoal,
                          border: `1.5px solid ${formData.type === option.value ? colors.olive : colors.cream}`,
                          borderRadius: "12px",
                          cursor: "pointer",
                          fontWeight: 500,
                          fontSize: ".85rem",
                          transition: "all 0.2s ease"
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: `1.5px solid ${colors.cream}`,
                      borderRadius: "12px",
                      outline: "none",
                      fontSize: ".9rem",
                      transition: "all 0.2s ease"
                    }}
                    onFocus={(e) => e.target.style.borderColor = colors.olive}
                    onBlur={(e) => e.target.style.borderColor = colors.cream}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+92 300 1234567"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: `1.5px solid ${colors.cream}`,
                      borderRadius: "12px",
                      outline: "none",
                      fontSize: ".9rem",
                      transition: "all 0.2s ease"
                    }}
                    onFocus={(e) => e.target.style.borderColor = colors.olive}
                    onBlur={(e) => e.target.style.borderColor = colors.cream}
                  />
                </div>

                {/* Address */}
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="123 Main Street"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: `1.5px solid ${colors.cream}`,
                      borderRadius: "12px",
                      outline: "none",
                      fontSize: ".9rem",
                      transition: "all 0.2s ease"
                    }}
                    onFocus={(e) => e.target.style.borderColor = colors.olive}
                    onBlur={(e) => e.target.style.borderColor = colors.cream}
                  />
                </div>

                {/* City, State, Zip */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Lahore"
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "12px",
                        outline: "none",
                        fontSize: ".9rem",
                        transition: "all 0.2s ease"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                      State
                    </label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="Punjab"
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "12px",
                        outline: "none",
                        fontSize: ".9rem",
                        transition: "all 0.2s ease"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      placeholder="54000"
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: `1.5px solid ${colors.cream}`,
                        borderRadius: "12px",
                        outline: "none",
                        fontSize: ".9rem",
                        transition: "all 0.2s ease"
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.olive}
                      onBlur={(e) => e.target.style.borderColor = colors.cream}
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                    Country *
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: `1.5px solid ${colors.cream}`,
                      borderRadius: "12px",
                      outline: "none",
                      fontSize: ".9rem",
                      background: colors.white,
                      cursor: "pointer"
                    }}
                    onFocus={(e) => e.target.style.borderColor = colors.olive}
                    onBlur={(e) => e.target.style.borderColor = colors.cream}
                  >
                    <option value="PK">Pakistan</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="AE">UAE</option>
                  </select>
                </div>

                {/* Set as Default */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px",
                  background: colors.ivory,
                  borderRadius: "12px"
                }}>
                  <input
                    type="checkbox"
                    checked={formData.is_default}
                    onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
                    style={{ width: "18px", height: "18px", cursor: "pointer" }}
                  />
                  <label style={{ fontSize: ".85rem", color: colors.charcoal, cursor: "pointer" }}>
                    Set as default shipping address
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "12px", marginTop: "28px", paddingTop: "20px", borderTop: `1px solid ${colors.cream}` }}>
                <button
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: "12px",
                    background: "transparent",
                    border: `1.5px solid ${colors.cream}`,
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontSize: ".85rem",
                    fontWeight: 500,
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = colors.muted}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = colors.cream}
                >
                  Cancel
                </button>
                <button
                  onClick={editingAddress ? handleUpdateAddress : handleAddAddress}
                  disabled={submitting}
                  style={{
                    flex: 2,
                    padding: "12px",
                    background: colors.olive,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontSize: ".85rem",
                    fontWeight: 600,
                    transition: "all 0.2s ease",
                    opacity: submitting ? 0.7 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!submitting) e.currentTarget.style.background = colors.charcoal;
                  }}
                  onMouseLeave={(e) => {
                    if (!submitting) e.currentTarget.style.background = colors.olive;
                  }}
                >
                  {submitting ? (
                    <>
                      <div style={{ width: "14px", height: "14px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.6s linear infinite", display: "inline-block", marginRight: "8px" }} />
                      Saving...
                    </>
                  ) : (
                    editingAddress ? 'Update Address' : 'Add Address'
                  )}
                </button>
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