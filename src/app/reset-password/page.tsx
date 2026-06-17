// app/reset-password/page.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Eye, EyeOff, Lock } from "lucide-react";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const verified = localStorage.getItem("otp-verified");
    if (!verified) router.push("/forgot-password");
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    // Update password (mock)
    localStorage.removeItem("otp-verified");
    localStorage.removeItem("reset-email");
    router.push("/login");
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: "500px", margin: "0 auto", padding: "80px 28px" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", marginBottom: "8px", textAlign: "center" }}>Create New Password</h1>
        <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: "32px" }}>Your new password must be different from previous ones</p>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: 500 }}>New Password</label>
            <div style={{ display: "flex", alignItems: "center", border: "2px solid var(--cream)", borderRadius: "12px", padding: "0 12px", background: "#fff" }}>
              <Lock size={18} color="var(--muted)" />
              <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} style={{ width: "100%", padding: "14px 10px", border: "none", outline: "none" }} placeholder="••••••••" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ background: "none", border: "none", cursor: "pointer" }}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </div>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: 500 }}>Confirm Password</label>
            <div style={{ display: "flex", alignItems: "center", border: "2px solid var(--cream)", borderRadius: "12px", padding: "0 12px", background: "#fff" }}>
              <Lock size={18} color="var(--muted)" />
              <input type={showPassword ? "text" : "password"} value={confirm} onChange={e => setConfirm(e.target.value)} style={{ width: "100%", padding: "14px 10px", border: "none", outline: "none" }} placeholder="••••••••" />
            </div>
          </div>
          {error && <p style={{ color: "#c4583a", fontSize: "0.8rem", marginBottom: "16px" }}>{error}</p>}
          <button type="submit" style={{ width: "100%", background: "var(--charcoal)", color: "#fff", borderRadius: "50px", padding: "14px", fontWeight: 600, cursor: "pointer" }}>Reset Password</button>
        </form>
      </div>
      <Footer />
    </>
  );
}