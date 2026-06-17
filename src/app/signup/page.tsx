// src/app/signup/page.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, ArrowRight } from 'lucide-react';

interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirm_password: string;
}

export default function SignupPage() {
  const { signup } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>({
    name: '',
    email: '',
    password: '',
    confirm_password: '',
  });
  const [error, setError] = useState('');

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }
    
    const success = await signup(formData);
    if (!success) {
      setError('Signup failed. Please try again.');
    }
    setLoading(false);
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
            }}>JOIN US</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Create your account</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Create <em style={{ color: colors.olive, fontStyle: "italic" }}>Account</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "400px", margin: "0 auto" }}>
            Join our community and enjoy a curated shopping experience
          </p>
        </div>
      </div>

      {/* Signup Form */}
      <div style={{ 
        maxWidth: "500px", 
        margin: "0 auto", 
        padding: "48px 28px" 
      }}>
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "40px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)"
        }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Name Field */}
            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                fontWeight: 600, 
                color: colors.charcoal,
                fontSize: ".85rem"
              }}>
                Full Name *
              </label>
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                border: `1.5px solid ${colors.cream}`, 
                borderRadius: "14px", 
                padding: "0 16px",
                background: colors.white,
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
                <User size={18} color={colors.muted} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "14px 12px",
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    color: colors.charcoal,
                    fontSize: ".9rem"
                  }}
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>
            
            {/* Email Field */}
            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                fontWeight: 600, 
                color: colors.charcoal,
                fontSize: ".85rem"
              }}>
                Email Address *
              </label>
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                border: `1.5px solid ${colors.cream}`, 
                borderRadius: "14px", 
                padding: "0 16px",
                background: colors.white,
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
                <Mail size={18} color={colors.muted} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "14px 12px",
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    color: colors.charcoal,
                    fontSize: ".9rem"
                  }}
                  placeholder="hello@verdana.com"
                  required
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                fontWeight: 600, 
                color: colors.charcoal,
                fontSize: ".85rem"
              }}>
                Password *
              </label>
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                border: `1.5px solid ${colors.cream}`, 
                borderRadius: "14px", 
                padding: "0 16px",
                background: colors.white,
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
                <Lock size={18} color={colors.muted} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "14px 12px",
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    color: colors.charcoal,
                    fontSize: ".9rem"
                  }}
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: colors.muted,
                    display: "flex",
                    alignItems: "center"
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p style={{ fontSize: ".7rem", color: colors.muted, marginTop: "6px" }}>
                Must be at least 6 characters
              </p>
            </div>
            
            {/* Confirm Password Field */}
            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                fontWeight: 600, 
                color: colors.charcoal,
                fontSize: ".85rem"
              }}>
                Confirm Password *
              </label>
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                border: `1.5px solid ${colors.cream}`, 
                borderRadius: "14px", 
                padding: "0 16px",
                background: colors.white,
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
                <Lock size={18} color={colors.muted} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    padding: "14px 12px",
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    color: colors.charcoal,
                    fontSize: ".9rem"
                  }}
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: colors.muted,
                    display: "flex",
                    alignItems: "center"
                  }}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            
            {/* Error Message */}
            {error && (
              <div style={{
                background: `rgba(232,76,30,0.1)`,
                color: colors.terra,
                padding: "12px 16px",
                borderRadius: "12px",
                fontSize: ".8rem",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}>
                <span>⚠️</span> {error}
              </div>
            )}
            
            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                background: colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "30px",
                padding: "14px",
                fontSize: ".95rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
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
              {loading ? 'Creating Account...' : 'Sign Up'} 
              {!loading && <UserPlus size={18} />}
            </button>
            
            {/* Divider */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              margin: "8px 0"
            }}>
              <div style={{ flex: 1, height: "1px", background: colors.cream }} />
              <span style={{ fontSize: ".75rem", color: colors.muted }}>or</span>
              <div style={{ flex: 1, height: "1px", background: colors.cream }} />
            </div>
            
            {/* Login Link */}
            <p style={{ textAlign: "center", fontSize: ".85rem", color: colors.muted }}>
              Already have an account?{' '}
              <Link 
                href="/login" 
                style={{ 
                  color: colors.olive, 
                  textDecoration: "none",
                  fontWeight: 500,
                  transition: "color 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.charcoal}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.olive}
              >
                Log In →
              </Link>
            </p>
          </form>
        </div>
        
        {/* Benefits Section */}
        <div style={{
          marginTop: "24px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          textAlign: "center"
        }}>
          <div>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: `rgba(117,133,69,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 8px"
            }}>
              <span style={{ fontSize: "1.2rem" }}>🎁</span>
            </div>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Welcome Bonus</p>
          </div>
          <div>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: `rgba(232,76,30,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 8px"
            }}>
              <span style={{ fontSize: "1.2rem" }}>🚚</span>
            </div>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Free Shipping</p>
          </div>
          <div>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: `rgba(196,164,90,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 8px"
            }}>
              <span style={{ fontSize: "1.2rem" }}>⭐</span>
            </div>
            <p style={{ fontSize: ".7rem", color: colors.muted }}>Rewards Points</p>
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