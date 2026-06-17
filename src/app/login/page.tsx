// src/app/login/page.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Lock, Eye, EyeOff, Store, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const success = await login(email, password);
    if (!success) {
      setError('Invalid email or password');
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
            }}>WELCOME BACK</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Sign in to continue</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Sign In to <em style={{ color: colors.olive, fontStyle: "italic" }}>Your Account</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "400px", margin: "0 auto" }}>
            Access your orders, wishlist, and personalized recommendations
          </p>
        </div>
      </div>

      {/* Login Form */}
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
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Email Field */}
            <div>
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
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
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
                Password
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
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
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
              {loading ? 'Signing in...' : 'Sign In'} 
              {!loading && <ArrowRight size={18} />}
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
            
            {/* Links */}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".85rem" }}>
              <Link 
                href="/forgot-password" 
                style={{ 
                  color: colors.olive, 
                  textDecoration: "none",
                  transition: "color 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.charcoal}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.olive}
              >
                Forgot Password?
              </Link>
              <Link 
                href="/signup" 
                style={{ 
                  color: colors.olive, 
                  textDecoration: "none",
                  transition: "color 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.charcoal}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.olive}
              >
                Create Account →
              </Link>
            </div>
          </form>
        </div>
        
        {/* Demo Credentials Note */}
        <div style={{
          marginTop: "24px",
          textAlign: "center",
          padding: "16px",
          background: `rgba(117,133,69,0.05)`,
          borderRadius: "16px",
          border: `1px solid ${colors.cream}`
        }}>
          <p style={{ fontSize: ".75rem", color: colors.muted, marginBottom: "8px" }}>
            🔐 Demo Credentials
          </p>
          <p style={{ fontSize: ".7rem", color: colors.muted }}>
            Email: <span style={{ color: colors.olive, fontWeight: 500 }}>customer@test.com</span> / 
            Password: <span style={{ color: colors.olive, fontWeight: 500 }}>Test@12345</span>
          </p>
          <p style={{ fontSize: ".65rem", color: colors.muted, marginTop: "6px" }}>
            Admin: admin@store.com / Admin@12345
          </p>
        </div>
      </div>
      
      {/* Features Section */}
      <div style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "40px 28px 80px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "24px"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: `rgba(117,133,69,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 12px"
          }}>
            <span style={{ fontSize: "1.5rem" }}>🛍️</span>
          </div>
          <h3 style={{ fontSize: ".85rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Track Orders</h3>
          <p style={{ fontSize: ".7rem", color: colors.muted }}>View your order history</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: `rgba(232,76,30,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 12px"
          }}>
            <span style={{ fontSize: "1.5rem" }}>❤️</span>
          </div>
          <h3 style={{ fontSize: ".85rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Save Favorites</h3>
          <p style={{ fontSize: ".7rem", color: colors.muted }}>Create your wishlist</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: `rgba(196,164,90,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 12px"
          }}>
            <span style={{ fontSize: "1.5rem" }}>⚡</span>
          </div>
          <h3 style={{ fontSize: ".85rem", fontWeight: 600, color: colors.charcoal, marginBottom: "4px" }}>Fast Checkout</h3>
          <p style={{ fontSize: ".7rem", color: colors.muted }}>One-click purchase</p>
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