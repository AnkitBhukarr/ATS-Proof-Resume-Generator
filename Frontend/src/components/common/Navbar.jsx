import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { logout } from "../../store/userSlice";
import { saveResume } from "../../store/resumeSlice";
import PricingModal from "../payment/PricingModal";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, plan, token } = useSelector(s => s.user);
  const [showPricing, setShowPricing] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("cf_session");
    dispatch(logout());
    navigate("/");
  };

  const handleSave = () => {
    dispatch(saveResume());
  };

  const isBuilder = location.pathname === "/builder";

  if (!token) return null;

  return (
    <>
      <nav style={navStyle}>
        <div onClick={() => navigate("/dashboard")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={logoStyle}>CF</div>
          <span style={brandStyle}>CareerForge</span>
          <span style={badgeStyle(plan)}>{plan === "pro" ? "⚡ Pro" : "Free"}</span>
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          <NavLink to="/builder" current={location.pathname} label="Builder" navigate={navigate} />
          <NavLink to="/dashboard" current={location.pathname} label="Dashboard" navigate={navigate} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {isBuilder && (<button onClick={handleSave} style={navBtnStyle("secondary")}>Save</button>)}
          {plan === "free" && (<button onClick={() => setShowPricing(true)} style={navBtnStyle("gradient")}>⚡ Upgrade</button>)}
          <div style={avatarStyle} title={profile?.email}>{profile?.name?.charAt(0)?.toUpperCase() || "U"}</div>
          <button onClick={handleLogout} style={navBtnStyle("secondary")}>Logout</button>
        </div>
      </nav>

      {showPricing && <PricingModal onClose={() => setShowPricing(false)} />}
    </>
  );
}

function NavLink({ to, current, label, navigate }) {
  const active = current === to;
  return (
    <button onClick={() => navigate(to)} style={{ padding: "7px 16px", borderRadius: "8px", border: "none", background: active ? "rgba(0, 217, 255, 0.1)" : "transparent", color: active ? "#00d9ff" : "var(--color-text-secondary)", fontSize: "13px", cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: active ? 600 : 500 }}>
      {label}
    </button>
  );
}

const navStyle = { height: "64px", borderBottom: "1px solid #e5e7eb", background: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)" };
const logoStyle = { width: "32px", height: "32px", borderRadius: "50%", background: "linear-gradient(135deg, #00d9ff, #c77dff)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: "14px", flexShrink: 0 };
const brandStyle = { fontSize: "16px", fontWeight: 700, color: "var(--color-text-primary)", letterSpacing: "-0.3px" };
const badgeStyle = (plan) => ({ fontSize: "10px", padding: "3px 9px", borderRadius: "20px", background: plan === "pro" ? "rgba(0, 217, 255, 0.15)" : "#f0f0f0", color: plan === "pro" ? "#00d9ff" : "var(--color-text-tertiary)", fontFamily: "var(--font-sans)", fontWeight: 600 });
const navBtnStyle = (variant) => { const base = { padding: "7px 16px", borderRadius: "8px", fontSize: "13px", cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: 500 }; if (variant === "gradient") return { ...base, border: "none", background: "linear-gradient(135deg, #00d9ff, #c77dff)", color: "#fff" }; return { ...base, background: "#f8f9fa", color: "var(--color-text-secondary)", border: "1px solid #e5e7eb" }; };
const avatarStyle = { width: "32px", height: "32px", borderRadius: "50%", background: "linear-gradient(135deg, #00d9ff, #c77dff)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 600, fontFamily: "var(--font-sans)", flexShrink: 0 };
