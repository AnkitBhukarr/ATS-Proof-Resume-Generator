import React from "react";
import CheckoutButton from "./CheckoutButton";

export default function PricingModal({ onClose }) {
  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={closeBtnStyle}>×</button>
        <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: "24px", marginTop: 0, marginBottom: "8px" }}>Upgrade to Pro</h2>
        <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", fontFamily: "var(--font-sans)", margin: "0 0 24px" }}>Unlock unlimited resumes and premium AI features</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", margin: "24px 0" }}>
          <PlanCard name="Free" price="₹0" features={["1 resume", "Basic templates", "PDF download", "ATS scoring"]} current />
          <PlanCard name="Pro" price="₹499/mo" features={["Unlimited resumes", "Premium templates", "Cover letters", "AI rewrites", "Priority support"]} highlighted />
        </div>

        <CheckoutButton />
      </div>
    </div>
  );
}

function PlanCard({ name, price, features, current, highlighted }) {
  return (
    <div style={{ padding: "24px", borderRadius: "12px", border: highlighted ? "2px solid #00d9ff" : "1px solid #e5e7eb", background: highlighted ? "rgba(0, 217, 255, 0.05)" : "#f8f9fa", position: "relative" }}>
      {highlighted && (<span style={{ position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #00d9ff, #c77dff)", color: "#fff", fontSize: "10px", padding: "3px 10px", borderRadius: "20px", fontFamily: "var(--font-sans)", fontWeight: 600 }}>RECOMMENDED</span>)}
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, marginBottom: "4px", color: highlighted ? "#00d9ff" : "var(--color-text-primary)" }}>{name}</div>
      <div style={{ fontSize: "24px", fontWeight: 700, fontFamily: "var(--font-sans)", color: highlighted ? "#00d9ff" : "var(--color-text-primary)", marginBottom: "12px" }}>{price}</div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
        {features.map(f => (<li key={f} style={{ fontSize: "12px", fontFamily: "var(--font-sans)", color: "var(--color-text-secondary)", display: "flex", gap: "6px" }}><span>✓</span> {f}</li>))}
      </ul>
    </div>
  );
}

const overlayStyle = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 };
const modalStyle = { background: "#fff", borderRadius: "16px", padding: "40px", width: "560px", maxWidth: "90vw", position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.12)" };
const closeBtnStyle = { position: "absolute", top: "16px", right: "16px", background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "var(--color-text-tertiary)" };
