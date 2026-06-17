// components/ChatbotWidget.tsx
"use client";
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; sender: "user" | "bot" }[]>([
    { text: "Hi! I'm your Verdana assistant. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { text: input, sender: "user" }]);
    // mock bot reply
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "Thanks for your message! Our team will get back to you shortly.", sender: "bot" }]);
    }, 500);
    setInput("");
  };

  return (
    <>
      {/* Chat Button */}
      <button onClick={() => setOpen(!open)} style={{ position: "fixed", bottom: "28px", right: "28px", width: "56px", height: "56px", borderRadius: "50%", background: "var(--olive)", color: "#fff", border: "none", cursor: "pointer", boxShadow: "0 8px 20px rgba(0,0,0,0.2)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
      {/* Chat Window */}
      {open && (
        <div style={{ position: "fixed", bottom: "100px", right: "28px", width: "350px", height: "500px", background: "#fff", borderRadius: "24px", boxShadow: "0 20px 40px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column", overflow: "hidden", zIndex: 1000 }}>
          <div style={{ background: "var(--charcoal)", color: "#fff", padding: "16px 20px", fontWeight: 600 }}>Verdana Assistant ✨</div>
          <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ alignSelf: msg.sender === "user" ? "flex-end" : "flex-start", maxWidth: "80%", background: msg.sender === "user" ? "var(--charcoal)" : "var(--ivory)", color: msg.sender === "user" ? "#fff" : "var(--charcoal)", padding: "10px 14px", borderRadius: "18px", fontSize: "0.85rem" }}>{msg.text}</div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--cream)", padding: "12px", display: "flex", gap: "8px" }}>
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === "Enter" && sendMessage()} placeholder="Type a message..." style={{ flex: 1, border: "1px solid var(--cream)", borderRadius: "40px", padding: "10px 16px", outline: "none" }} />
            <button onClick={sendMessage} style={{ background: "var(--charcoal)", color: "#fff", border: "none", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer" }}><Send size={18} /></button>
          </div>
        </div>
      )}
    </>
  );
}