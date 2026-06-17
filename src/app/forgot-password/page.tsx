// src/app/forgot-password/page.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, ArrowLeft, Shield, CheckCircle, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    if (!email) {
      setError("Please enter your email address");
      setLoading(false);
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }
    
    try {
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store email for OTP verification
      localStorage.setItem("reset-email", email);
      setSubmitted(true);
      toast.success("Verification code sent to your email!");
      
      // Redirect to verify OTP after showing success message
      setTimeout(() => {
        router.push("/verify-otp");
      }, 1500);
    } catch (error) {
      setError("Something went wrong. Please try again.");
      toast.error("Failed to send verification code");
    } finally {
      setLoading(false);
    }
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
            }}>ACCOUNT RECOVERY</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Reset your password</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Reset <em style={{ color: colors.olive, fontStyle: "italic" }}>Password</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "450px", margin: "0 auto" }}>
            Enter your email address and we'll send you a verification code to reset your password.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "550px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Form Card */}
        <div style={{
          background: colors.white,
          borderRadius: "28px",
          border: `1px solid ${colors.cream}`,
          padding: "40px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
          textAlign: "center"
        }}>
          
          {/* Icon */}
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "40px",
            background: `rgba(117,133,69,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px"
          }}>
            <Shield size={36} color={colors.olive} />
          </div>
          
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.3rem",
            color: colors.charcoal,
            marginBottom: "8px"
          }}>
            Forgot Your Password?
          </h2>
          <p style={{
            color: colors.muted,
            fontSize: ".85rem",
            marginBottom: "32px",
            lineHeight: 1.6
          }}>
            Don't worry! It happens. Please enter the email address associated with your account.
          </p>
          
          {/* Success Message */}
          {submitted && (
            <div style={{
              background: `rgba(117,133,69,0.1)`,
              color: colors.olive,
              padding: "14px 16px",
              borderRadius: "16px",
              marginBottom: "28px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: ".85rem",
              textAlign: "left"
            }}>
              <CheckCircle size={18} />
              <span>Verification code sent to {email}! Redirecting...</span>
            </div>
          )}
          
          {/* Error Message */}
          {error && !submitted && (
            <div style={{
              background: `rgba(232,76,30,0.1)`,
              color: colors.terra,
              padding: "14px 16px",
              borderRadius: "16px",
              marginBottom: "28px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: ".85rem",
              textAlign: "left"
            }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div style={{ marginBottom: "28px", textAlign: "left" }}>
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
                  onChange={(e) => setEmail(e.target.value)}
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
            
            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || submitted}
              style={{
                width: "100%",
                background: loading ? colors.muted : colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "30px",
                padding: "14px",
                fontSize: ".95rem",
                fontWeight: 600,
                cursor: (loading || submitted) ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                opacity: (loading || submitted) ? 0.7 : 1
              }}
              onMouseEnter={(e) => {
                if (!loading && !submitted) e.currentTarget.style.background = colors.olive;
              }}
              onMouseLeave={(e) => {
                if (!loading && !submitted) e.currentTarget.style.background = colors.charcoal;
              }}
            >
              {loading ? (
                <>
                  <div style={{ width: "18px", height: "18px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  Sending...
                </>
              ) : submitted ? (
                <>
                  <CheckCircle size={18} /> Code Sent!
                </>
              ) : (
                <>
                  Send Verification Code
                </>
              )}
            </button>
          </form>
          
          {/* Divider */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            margin: "28px 0 20px"
          }}>
            <div style={{ flex: 1, height: "1px", background: colors.cream }} />
            <span style={{ fontSize: ".75rem", color: colors.muted }}>or</span>
            <div style={{ flex: 1, height: "1px", background: colors.cream }} />
          </div>
          
          {/* Back to Login Link */}
          <Link href="/login" style={{ textDecoration: "none" }}>
            <button style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "transparent",
              border: "none",
              color: colors.charcoal,
              fontSize: ".85rem",
              cursor: "pointer",
              transition: "color 0.2s ease",
              margin: "0 auto"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = colors.olive}
            onMouseLeave={(e) => e.currentTarget.style.color = colors.charcoal}>
              <ArrowLeft size={16} /> Back to Login
            </button>
          </Link>
        </div>
        
        {/* Help Text */}
        <div style={{
          marginTop: "32px",
          textAlign: "center",
          padding: "20px",
          background: colors.ivory,
          borderRadius: "20px",
          border: `1px solid ${colors.cream}`
        }}>
          <p style={{ fontSize: ".75rem", color: colors.muted, marginBottom: "8px" }}>
            🔒 Need help?
          </p>
          <p style={{ fontSize: ".7rem", color: colors.muted }}>
            Contact our support team at{' '}
            <a href="mailto:support@verdana.com" style={{ color: colors.olive, textDecoration: "none" }}>
              support@verdana.com
            </a>
          </p>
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