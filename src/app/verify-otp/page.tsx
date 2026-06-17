// src/app/verify-otp/page.tsx
"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Mail, Clock, RefreshCw, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { authAPI } from "@/lib/api";

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [email, setEmail] = useState("");
  const router = useRouter();

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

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
    const resetEmail = localStorage.getItem("reset-email");
    if (!resetEmail) {
      router.push("/forgot-password");
    } else {
      setEmail(resetEmail);
    }
    
    // Start timer for resend
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [router]);

  // Auto-focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    // Only allow numbers
    if (value && !/^\d*$/.test(value)) return;
    
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");
    
    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    
    // Auto-submit when all digits are filled
    if (value && index === 5 && newOtp.every(digit => digit !== "")) {
      setTimeout(() => {
        handleSubmit(new SubmitEvent("submit") as any);
      }, 100);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    // Handle backspace to go to previous input
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (pastedData.length === 6 && /^\d+$/.test(pastedData)) {
      const digits = pastedData.split("");
      setOtp(digits);
      digits.forEach((digit, idx) => {
        if (inputRefs.current[idx]) {
          inputRefs.current[idx]!.value = digit;
        }
      });
      // Auto-submit after paste
      setTimeout(() => {
        handleSubmit(new SubmitEvent("submit") as any);
      }, 100);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join("");
    
    if (otpString.length !== 6) {
      setError("Please enter the complete 6-digit code");
      toast.error("Please enter the complete 6-digit code");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo, accept 123456
      if (otpString === "123456") {
        localStorage.setItem("otp-verified", "true");
        toast.success("OTP verified successfully!");
        router.push("/reset-password");
      } else {
        setError("Invalid verification code. Please try again.");
        toast.error("Invalid verification code");
        // Clear OTP on error
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setError("Failed to verify OTP. Please try again.");
      toast.error("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    
    setResendLoading(true);
    try {
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("New verification code sent to your email!");
      setTimer(60);
      setCanResend(false);
      
      // Reset timer
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      console.error("Error resending OTP:", error);
      toast.error("Failed to resend code. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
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
            }}>VERIFICATION</span>
            <span style={{ fontSize: ".74rem", color: colors.olive, fontWeight: 600 }}>Secure access</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display',Georgia,serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontWeight: 700,
            color: colors.charcoal,
            lineHeight: 1.08,
            marginBottom: "8px"
          }}>
            Verify Your <em style={{ color: colors.olive, fontStyle: "italic" }}>Identity</em>
          </h1>
          <p style={{ color: colors.muted, fontSize: ".9rem", maxWidth: "450px", margin: "0 auto" }}>
            Enter the 6-digit verification code sent to your email
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "550px", margin: "0 auto", padding: "48px 28px 60px" }}>
        
        {/* Email Info Card */}
        <div style={{
          background: colors.white,
          borderRadius: "24px",
          border: `1px solid ${colors.cream}`,
          padding: "20px 24px",
          marginBottom: "32px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          flexWrap: "wrap"
        }}>
          <div style={{
            width: "44px",
            height: "44px",
            borderRadius: "12px",
            background: `rgba(117,133,69,0.1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Mail size={22} color={colors.olive} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: ".7rem", color: colors.muted }}>Verification code sent to</div>
            <div style={{ fontWeight: 600, color: colors.charcoal }}>{email || "your email address"}</div>
          </div>
          <Link href="/forgot-password">
            <button style={{
              padding: "6px 16px",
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
            }}>
              Change Email
            </button>
          </Link>
        </div>

        {/* OTP Form Card */}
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
            Enter Verification Code
          </h2>
          <p style={{
            color: colors.muted,
            fontSize: ".85rem",
            marginBottom: "32px"
          }}>
            Please enter the 6-digit code we sent to your email
          </p>
          
          {/* Error Message */}
          {error && (
            <div style={{
              background: `rgba(232,76,30,0.1)`,
              color: colors.terra,
              padding: "12px 16px",
              borderRadius: "12px",
              marginBottom: "24px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: ".8rem",
              textAlign: "left"
            }}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
          
          <form onSubmit={handleSubmit} onPaste={handlePaste}>
            {/* OTP Inputs */}
            <div style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              marginBottom: "32px",
              flexWrap: "wrap"
            }}>
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  id={`otp-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  autoComplete="off"
                  style={{
                    width: "56px",
                    height: "70px",
                    textAlign: "center",
                    fontSize: "1.8rem",
                    fontWeight: 600,
                    borderRadius: "16px",
                    border: `2px solid ${error ? colors.terra : colors.cream}`,
                    background: colors.white,
                    color: colors.charcoal,
                    outline: "none",
                    transition: "all 0.2s ease",
                    boxShadow: digit ? `0 0 0 2px ${colors.olive}20` : "none"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = colors.olive;
                    e.target.style.boxShadow = `0 0 0 3px rgba(117,133,69,0.1)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = error ? colors.terra : colors.cream;
                    e.target.style.boxShadow = "none";
                  }}
                />
              ))}
            </div>
            
            {/* Verify Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                background: loading ? colors.muted : colors.charcoal,
                color: colors.white,
                border: "none",
                borderRadius: "50px",
                padding: "14px",
                fontSize: ".95rem",
                fontWeight: 600,
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                opacity: loading ? 0.7 : 1,
                marginBottom: "20px"
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.background = colors.olive;
              }}
              onMouseLeave={(e) => {
                if (!loading) e.currentTarget.style.background = colors.charcoal;
              }}
            >
              {loading ? (
                <>
                  <div style={{ width: "18px", height: "18px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle size={18} /> Verify Code
                </>
              )}
            </button>
          </form>
          
          {/* Divider */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            margin: "20px 0"
          }}>
            <div style={{ flex: 1, height: "1px", background: colors.cream }} />
            <span style={{ fontSize: ".75rem", color: colors.muted }}>or</span>
            <div style={{ flex: 1, height: "1px", background: colors.cream }} />
          </div>
          
          {/* Resend Section */}
          <div>
            <p style={{ color: colors.muted, fontSize: ".85rem", marginBottom: "12px" }}>
              Didn't receive the code?
            </p>
            {canResend ? (
              <button
                onClick={handleResend}
                disabled={resendLoading}
                style={{
                  background: "transparent",
                  border: "none",
                  color: colors.olive,
                  fontSize: ".85rem",
                  fontWeight: 600,
                  cursor: resendLoading ? "not-allowed" : "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "color 0.2s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = colors.charcoal}
                onMouseLeave={(e) => e.currentTarget.style.color = colors.olive}
              >
                {resendLoading ? (
                  <>
                    <RefreshCw size={14} style={{ animation: "spin 0.8s linear infinite" }} />
                    Sending...
                  </>
                ) : (
                  <>
                    <RefreshCw size={14} /> Resend Code
                  </>
                )}
              </button>
            ) : (
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                background: colors.ivory,
                borderRadius: "30px"
              }}>
                <Clock size={14} color={colors.muted} />
                <span style={{ fontSize: ".8rem", color: colors.muted }}>
                  Resend available in {formatTime(timer)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Help Section */}
        <div style={{
          marginTop: "32px",
          background: colors.ivory,
          borderRadius: "20px",
          padding: "20px",
          textAlign: "center"
        }}>
          <p style={{ fontSize: ".75rem", color: colors.muted, marginBottom: "8px" }}>
            🔒 Having trouble receiving the code?
          </p>
          <Link href="/contact">
            <button style={{
              background: "transparent",
              border: "none",
              color: colors.olive,
              fontSize: ".75rem",
              cursor: "pointer",
              textDecoration: "underline"
            }}>
              Contact Support
            </button>
          </Link>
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