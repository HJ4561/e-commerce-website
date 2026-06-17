// src/app/account/profile/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { authAPI } from '@/lib/api';
import { User, Mail, Phone, MapPin, Calendar, Edit2, Save, X, Camera, Eye, EyeOff, CheckCircle, AlertCircle, ArrowLeft, Lock, Shield, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';

interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role?: string;
  created_at?: string;
  last_login?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    old_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [updating, setUpdating] = useState(false);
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
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    try {
      const response = await authAPI.getProfile();
      const user = response.user as UserProfile;
      setProfile(user);
      setEditForm({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
      });
    } catch (error) {
      console.error('Error loading profile:', error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!editForm.name) {
      toast.error('Name is required');
      return;
    }

    setUpdating(true);
    try {
      const updateData: { name: string; phone?: string; address?: string } = {
        name: editForm.name,
      };
      if (editForm.phone) updateData.phone = editForm.phone;
      if (editForm.address) updateData.address = editForm.address;

      await authAPI.updateProfile(updateData);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      loadProfile();
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.new_password !== passwordData.confirm_password) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordData.new_password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setUpdating(true);
    try {
      await authAPI.changePassword({
        old_password: passwordData.old_password,
        new_password: passwordData.new_password,
        confirm_password: passwordData.confirm_password,
      });
      toast.success('Password changed successfully!');
      setShowPasswordModal(false);
      setPasswordData({ old_password: '', new_password: '', confirm_password: '' });
    } catch (error: any) {
      console.error('Error changing password:', error);
      toast.error(error?.response?.data?.message || 'Failed to change password');
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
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

  if (!profile) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center" }}>
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "40px",
            background: `rgba(117,133,69,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px"
          }}>
            <User size={40} color={colors.muted} />
          </div>
          <h2 style={{ fontSize: "1.5rem", color: colors.charcoal, marginBottom: "12px" }}>Profile Not Found</h2>
          <p style={{ color: colors.muted, marginBottom: "24px" }}>Unable to load your profile. Please try again.</p>
          <button
            onClick={() => router.push('/account')}
            style={{
              padding: "10px 28px",
              background: colors.charcoal,
              color: colors.white,
              border: "none",
              borderRadius: "30px",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}
          >
            Back to Account
          </button>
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
            }}>MY PROFILE</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Manage your account</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Profile <em style={{ color: colors.olive, fontStyle: "italic" }}>Settings</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem" }}>
            Manage your personal information and account settings
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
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
            marginBottom: "32px",
            transition: "color 0.2s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
          onMouseLeave={(e) => e.currentTarget.style.color = colors.muted}>
            <ArrowLeft size={16} /> Back to Account
          </button>
        </Link>

        <div style={{
          display: "grid",
          gridTemplateColumns: "320px 1fr",
          gap: "40px"
        }} className="profile-grid-responsive">
          
          {/* Left Column - Profile Card */}
          <div>
            <div style={{
              background: colors.white,
              borderRadius: "28px",
              border: `1px solid ${colors.cream}`,
              padding: "32px",
              textAlign: "center",
              position: "sticky",
              top: "100px"
            }}>
              {/* Avatar */}
              <div style={{
                position: "relative",
                display: "inline-block",
                marginBottom: "20px"
              }}>
                <div style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "60px",
                  background: `linear-gradient(135deg, ${colors.olive}20 0%, ${colors.olive}40 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto"
                }}>
                  <span style={{
                    fontSize: "3rem",
                    fontWeight: 700,
                    color: colors.olive
                  }}>{getInitials(profile.name)}</span>
                </div>
                <button style={{
                  position: "absolute",
                  bottom: "4px",
                  right: "4px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: colors.charcoal,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = colors.olive}
                onMouseLeave={(e) => e.currentTarget.style.background = colors.charcoal}>
                  <Camera size={16} color={colors.white} />
                </button>
              </div>
              
              <h2 style={{
                fontSize: "1.3rem",
                fontWeight: 700,
                color: colors.charcoal,
                marginBottom: "4px"
              }}>{profile.name}</h2>
              <p style={{
                fontSize: ".8rem",
                color: colors.olive,
                marginBottom: "16px"
              }}>{profile.role === 'customer' ? 'Customer' : profile.role}</p>
              
              <div style={{
                padding: "16px",
                background: colors.ivory,
                borderRadius: "16px",
                marginBottom: "20px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <Mail size={14} color={colors.muted} />
                  <span style={{ fontSize: ".8rem", color: colors.charcoal }}>{profile.email}</span>
                </div>
                {profile.phone && (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                    <Phone size={14} color={colors.muted} />
                    <span style={{ fontSize: ".8rem", color: colors.charcoal }}>{profile.phone}</span>
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Calendar size={14} color={colors.muted} />
                  <span style={{ fontSize: ".8rem", color: colors.charcoal }}>Joined {formatDate(profile.created_at)}</span>
                </div>
              </div>
              
              <button
                onClick={() => setShowPasswordModal(true)}
                style={{
                  width: "100%",
                  padding: "12px",
                  background: "transparent",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "30px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  fontSize: ".85rem",
                  fontWeight: 500,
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
                }}
              >
                <Lock size={16} /> Change Password
              </button>
            </div>
          </div>

          {/* Right Column - Edit Form */}
          <div>
            <div style={{
              background: colors.white,
              borderRadius: "28px",
              border: `1px solid ${colors.cream}`,
              padding: "32px"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "28px",
                paddingBottom: "16px",
                borderBottom: `1px solid ${colors.cream}`
              }}>
                <h2 style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: colors.charcoal,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}>
                  <User size={20} color={colors.olive} />
                  Personal Information
                </h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    style={{
                      padding: "8px 20px",
                      background: "transparent",
                      border: `1px solid ${colors.cream}`,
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
                    }}
                  >
                    <Edit2 size={14} /> Edit Profile
                  </button>
                ) : (
                  <div style={{ display: "flex", gap: "12px" }}>
                    <button
                      onClick={() => setIsEditing(false)}
                      style={{
                        padding: "8px 20px",
                        background: "transparent",
                        border: `1px solid ${colors.cream}`,
                        borderRadius: "30px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: ".8rem",
                        transition: "all 0.2s ease"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = colors.muted}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = colors.cream}
                    >
                      <X size={14} /> Cancel
                    </button>
                    <button
                      onClick={handleUpdateProfile}
                      disabled={updating}
                      style={{
                        padding: "8px 20px",
                        background: colors.olive,
                        color: colors.white,
                        border: "none",
                        borderRadius: "30px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: ".8rem",
                        fontWeight: 600,
                        transition: "all 0.2s ease",
                        opacity: updating ? 0.7 : 1
                      }}
                      onMouseEnter={(e) => {
                        if (!updating) e.currentTarget.style.background = colors.charcoal;
                      }}
                      onMouseLeave={(e) => {
                        if (!updating) e.currentTarget.style.background = colors.olive;
                      }}
                    >
                      {updating ? (
                        <>
                          <div style={{ width: "14px", height: "14px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.6s linear infinite" }} />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save size={14} /> Save Changes
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Name Field */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Full Name *
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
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
                  />
                ) : (
                  <div style={{
                    padding: "14px 16px",
                    background: colors.ivory,
                    borderRadius: "14px",
                    color: colors.charcoal
                  }}>
                    {profile.name}
                  </div>
                )}
              </div>

              {/* Email Field (Read-only) */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Email Address
                </label>
                <div style={{
                  padding: "14px 16px",
                  background: colors.ivory,
                  borderRadius: "14px",
                  color: colors.muted,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  <Mail size={16} color={colors.muted} />
                  <span>{profile.email}</span>
                </div>
                <p style={{ fontSize: ".7rem", color: colors.muted, marginTop: "6px" }}>
                  Email cannot be changed. Contact support for assistance.
                </p>
              </div>

              {/* Phone Field */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    placeholder="+92 XXX XXXXXXX"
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
                  />
                ) : (
                  <div style={{
                    padding: "14px 16px",
                    background: colors.ivory,
                    borderRadius: "14px",
                    color: profile.phone ? colors.charcoal : colors.muted
                  }}>
                    {profile.phone || "Not provided"}
                  </div>
                )}
              </div>

              {/* Address Field */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                  color: colors.charcoal,
                  fontSize: ".85rem"
                }}>
                  Shipping Address
                </label>
                {isEditing ? (
                  <textarea
                    value={editForm.address}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    placeholder="Your full shipping address"
                    rows={3}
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
                  />
                ) : (
                  <div style={{
                    padding: "14px 16px",
                    background: colors.ivory,
                    borderRadius: "14px",
                    color: profile.address ? colors.charcoal : colors.muted,
                    minHeight: "80px",
                    whiteSpace: "pre-wrap"
                  }}>
                    {profile.address || "No address provided"}
                  </div>
                )}
              </div>

              {/* Account Info Section */}
              <div style={{
                marginTop: "32px",
                paddingTop: "24px",
                borderTop: `1px solid ${colors.cream}`
              }}>
                <h3 style={{
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: colors.charcoal,
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  <Shield size={16} color={colors.olive} />
                  Account Information
                </h3>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "16px"
                }}>
                  <div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Member Since</div>
                    <div style={{ fontWeight: 500, color: colors.charcoal }}>{formatDate(profile.created_at)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: ".7rem", color: colors.muted }}>Account Type</div>
                    <div style={{ fontWeight: 500, color: colors.olive }}>{profile.role === 'customer' ? 'Customer' : profile.role}</div>
                  </div>
                  {profile.last_login && (
                    <div>
                      <div style={{ fontSize: ".7rem", color: colors.muted }}>Last Login</div>
                      <div style={{ fontWeight: 500, color: colors.charcoal }}>{formatDate(profile.last_login)}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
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
        }} onClick={() => setShowPasswordModal(false)}>
          <div style={{
            maxWidth: "500px",
            width: "100%",
            background: colors.white,
            borderRadius: "28px",
            overflow: "hidden",
            position: "relative"
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{
              padding: "24px",
              background: colors.olive,
              color: colors.white
            }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 600, margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
                <Lock size={20} /> Change Password
              </h3>
              <p style={{ fontSize: ".8rem", opacity: 0.8, marginTop: "4px" }}>
                Create a new secure password for your account
              </p>
            </div>
            
            <div style={{ padding: "28px" }}>
              {/* Old Password */}
              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                  Current Password
                </label>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "14px",
                  padding: "0 16px",
                  transition: "all 0.2s ease"
                }}
                onFocus={(e) => {
                  const parent = e.currentTarget;
                  parent.style.borderColor = colors.olive;
                  parent.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                }}
                onBlur={(e) => {
                  const parent = e.currentTarget;
                  parent.style.borderColor = colors.cream;
                  parent.style.boxShadow = "none";
                }}>
                  <input
                    type={showOldPassword ? 'text' : 'password'}
                    value={passwordData.old_password}
                    onChange={(e) => setPasswordData({ ...passwordData, old_password: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 0",
                      border: "none",
                      outline: "none",
                      fontSize: ".9rem",
                      background: "transparent"
                    }}
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                    style={{ background: "transparent", border: "none", cursor: "pointer", color: colors.muted }}
                  >
                    {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              {/* New Password */}
              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                  New Password
                </label>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "14px",
                  padding: "0 16px",
                  transition: "all 0.2s ease"
                }}
                onFocus={(e) => {
                  const parent = e.currentTarget;
                  parent.style.borderColor = colors.olive;
                  parent.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                }}
                onBlur={(e) => {
                  const parent = e.currentTarget;
                  parent.style.borderColor = colors.cream;
                  parent.style.boxShadow = "none";
                }}>
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={passwordData.new_password}
                    onChange={(e) => setPasswordData({ ...passwordData, new_password: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 0",
                      border: "none",
                      outline: "none",
                      fontSize: ".9rem",
                      background: "transparent"
                    }}
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    style={{ background: "transparent", border: "none", cursor: "pointer", color: colors.muted }}
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              {/* Confirm Password */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: 600, color: colors.charcoal, fontSize: ".85rem" }}>
                  Confirm New Password
                </label>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  border: `1.5px solid ${colors.cream}`,
                  borderRadius: "14px",
                  padding: "0 16px",
                  transition: "all 0.2s ease"
                }}
                onFocus={(e) => {
                  const parent = e.currentTarget;
                  parent.style.borderColor = colors.olive;
                  parent.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                }}
                onBlur={(e) => {
                  const parent = e.currentTarget;
                  parent.style.borderColor = colors.cream;
                  parent.style.boxShadow = "none";
                }}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={passwordData.confirm_password}
                    onChange={(e) => setPasswordData({ ...passwordData, confirm_password: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 0",
                      border: "none",
                      outline: "none",
                      fontSize: ".9rem",
                      background: "transparent"
                    }}
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{ background: "transparent", border: "none", cursor: "pointer", color: colors.muted }}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              {/* Password Requirements */}
              <div style={{
                padding: "12px",
                background: colors.ivory,
                borderRadius: "12px",
                marginBottom: "24px"
              }}>
                <p style={{ fontSize: ".7rem", color: colors.muted, marginBottom: "4px" }}>Password requirements:</p>
                <ul style={{ fontSize: ".7rem", color: colors.muted, paddingLeft: "20px", margin: 0 }}>
                  <li>Minimum 6 characters</li>
                  <li>Include letters and numbers</li>
                  <li>Cannot be same as current password</li>
                </ul>
              </div>
              
              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  onClick={() => setShowPasswordModal(false)}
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
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = colors.muted;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = colors.cream;
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleChangePassword}
                  disabled={updating}
                  style={{
                    flex: 1,
                    padding: "12px",
                    background: colors.olive,
                    color: colors.white,
                    border: "none",
                    borderRadius: "30px",
                    cursor: "pointer",
                    fontSize: ".85rem",
                    fontWeight: 600,
                    transition: "all 0.2s ease",
                    opacity: updating ? 0.7 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!updating) e.currentTarget.style.background = colors.charcoal;
                  }}
                  onMouseLeave={(e) => {
                    if (!updating) e.currentTarget.style.background = colors.olive;
                  }}
                >
                  {updating ? 'Changing...' : 'Change Password'}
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
        @media (max-width: 900px) {
          .profile-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </>
  );
}