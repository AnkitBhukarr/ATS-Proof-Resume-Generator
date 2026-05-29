import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { setUser } from "../../store/userSlice";
import { loginUser, registerUser } from "../../services/api";

export default function AuthPage({ mode }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLogin = mode === "login";

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    if (!form.email || !form.password || (!isLogin && !form.name)) {
      return setError("Please fill in all fields.");
    }
    setLoading(true);
    try {
      const data = isLogin
        ? await loginUser(form.email, form.password)
        : await registerUser(form.name, form.email, form.password);

      localStorage.setItem("cf_session", JSON.stringify(data));
      dispatch(setUser(data));
      navigate("/builder");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ ...logoStyle, marginBottom: "16px" }}>CF</div>
          <h1 style={titleStyle}>CareerForge Pro</h1>
          <p style={subtitleStyle}>
            {isLogin ? "Welcome back" : "Build your ATS-proof resume"}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {!isLogin && (
            <Field
              label="Full name"
              type="text"
              value={form.name}
              onChange={set("name")}
              placeholder="Jane Doe"
              onKeyDown={handleKeyDown}
            />
          )}
          <Field
            label="Email"
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="jane@example.com"
            onKeyDown={handleKeyDown}
          />
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={set("password")}
            placeholder="••••••••"
            onKeyDown={handleKeyDown}
          />
        </div>

        {error && (<div style={errorStyle}>{error}</div>)}

        <button onClick={handleSubmit} disabled={loading} style={submitBtnStyle}>
          {loading ? "Please wait..." : isLogin ? "Sign in" : "Create account"}
        </button>

        <p style={toggleStyle}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <Link to={isLogin ? "/register" : "/login"} style={linkStyle}>
            {isLogin ? "Sign up" : "Sign in"}
          </Link>
        </p>

        {!isLogin && (<p style={noteStyle}>By signing up, you agree to our Terms and Privacy Policy</p>)}
      </div>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder, onKeyDown }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <span style={labelStyle}>{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onKeyDown={onKeyDown}
        style={inputStyle}
      />
    </label>
  );
}

const pageStyle = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #f8f9fa 0%, #f0f3f7 50%, rgba(0, 217, 255, 0.1) 100%)", padding: "2rem" };
const cardStyle = { width: "100%", maxWidth: "420px", background: "#fff", borderRadius: "16px", padding: "48px 40px", boxShadow: "0 20px 60px rgba(0, 0, 0, 0.08)", border: "1px solid #e5e7eb" };
const logoStyle = { width: "56px", height: "56px", borderRadius: "50%", background: "linear-gradient(135deg, #00d9ff, #c77dff)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: "24px", margin: "0 auto" };
const titleStyle = { fontSize: "26px", fontWeight: 700, color: "var(--color-text-primary)", marginBottom: "4px" };
const subtitleStyle = { fontSize: "14px", color: "var(--color-text-secondary)" };
const labelStyle = { fontSize: "12px", color: "var(--color-text-secondary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" };
const inputStyle = { padding: "11px 14px", borderRadius: "10px", border: "1px solid #e5e7eb", background: "#f8f9fa", color: "var(--color-text-primary)", fontSize: "14px", fontFamily: "var(--font-sans)", outline: "none", width: "100%", transition: "border-color 0.2s" };
const submitBtnStyle = { marginTop: "24px", width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg, #00d9ff, #c77dff)", color: "#fff", fontSize: "15px", fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-sans)" };
const toggleStyle = { textAlign: "center", fontSize: "14px", color: "var(--color-text-secondary)", marginTop: "20px" };
const linkStyle = { color: "#00d9ff", fontWeight: 600, textDecoration: "none" };
const errorStyle = { marginTop: "16px", padding: "12px 16px", borderRadius: "10px", background: "#fee", color: "#c33", fontSize: "13px", fontFamily: "var(--font-sans)", border: "1px solid #fcc" };
const noteStyle = { textAlign: "center", fontSize: "12px", color: "var(--color-text-tertiary)", marginTop: "16px" };
