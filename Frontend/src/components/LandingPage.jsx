import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [atsScore, setAtsScore] = useState(null);
  const [step, setStep] = useState("upload");
  const [loading, setLoading] = useState(false);

  const handleDragEnter = () => setIsDragging(true);
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files[0]) handleFileUpload(files[0]);
  };

  const handleFileUpload = async (file) => {
    setLoading(true);
    try {
      let text = "";
      
      if (file.type === "text/plain") {
        text = await file.text();
      } else if (file.type.includes("word") || file.name.endsWith(".docx")) {
        text = await file.text();
      } else if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        alert("PDF support coming soon! Please upload as .txt or .doc file");
        setLoading(false);
        return;
      } else {
        text = await file.text();
      }

      // ATS Keywords
      const atsKeywords = [
        "experience", "skilled", "responsible", "managed", "developed", "designed",
        "implemented", "led", "improved", "increased", "reduced", "optimized",
        "python", "javascript", "java", "sql", "aws", "azure", "docker", "kubernetes",
        "react", "node", "express", "mongodb", "postgresql", "git", "agile", "scrum",
        "communication", "leadership", "teamwork", "problem solving", "analytical",
        "education", "bachelor", "master", "degree", "certification", "diploma",
        "project", "achievement", "result", "metric", "analytics", "data", "software"
      ];

      const textLower = text.toLowerCase();
      let matched = 0;

      atsKeywords.forEach(keyword => {
        if (textLower.includes(keyword)) {
          matched++;
        }
      });

      const score = Math.min(100, Math.round((matched / atsKeywords.length) * 100));
      console.log(`Matched ${matched}/${atsKeywords.length} keywords = ${score}%`);
      setAtsScore(score);
      setStep("score");
    } catch (err) {
      console.error("Error:", err);
      alert("Error reading file. Please use .txt or .doc format");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <header style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={logoStyle}>CF</div>
          <span style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-primary)" }}>
            CareerForge
          </span>
        </div>
        <button onClick={() => navigate("/login")} style={headerBtnStyle}>Sign In</button>
      </header>

      <div style={heroContainerStyle}>
        <div style={contentStyle}>
          <div style={heroTextStyle}>
            <h1 style={headingStyle}>
              Is your resume <span style={{ background: "linear-gradient(135deg, #00d9ff, #c77dff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>ATS-proof?</span>
            </h1>
            <p style={subheadingStyle}>
              AI-powered resume builder that ensures your resume beats ATS screening.
            </p>
          </div>

          {step === "upload" && (
            <>
              <div
                style={{...uploadZoneStyle, borderColor: isDragging ? "#00d9ff" : "#ddd", background: isDragging ? "rgba(0, 217, 255, 0.05)" : "#f8f9fa"}}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
              >
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", marginBottom: "16px" }}>
                    📄 Drop your resume here
                  </p>
                  <label style={{ cursor: "pointer" }}>
                    <input
                      type="file"
                      accept=".txt,.doc,.docx,.pdf"
                      onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
                      disabled={loading}
                      style={{ display: "none" }}
                    />
                    <span style={{...uploadBtnStyle, opacity: loading ? 0.6 : 1}}>
                      {loading ? "⏳ Analyzing..." : "Upload Resume"}
                    </span>
                  </label>
                  <p style={{ fontSize: "12px", color: "var(--color-text-tertiary)", marginTop: "12px" }}>
                    Supports: TXT, DOC, DOCX, PDF
                  </p>
                </div>
              </div>

              {/* Sign Up Button Below */}
              <button 
                onClick={() => navigate("/register")}
                style={{...uploadBtnStyle, width: "100%", background: "#f0f0f0", color: "#666", border: "none"}}
              >
                Sign Up & Improve Your Resume
              </button>
            </>
          )}

          {step === "score" && atsScore !== null && (
            <div style={{ background: "#fff", padding: "32px", borderRadius: "12px", border: "2px solid #00d9ff", textAlign: "center" }}>
              <div style={{ fontSize: "12px", color: "var(--color-text-secondary)", marginBottom: "8px" }}>YOUR ATS SCORE</div>
              <div style={{ fontSize: "56px", fontWeight: 700, background: "linear-gradient(135deg, #00d9ff, #c77dff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {atsScore}%
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", marginTop: "12px", marginBottom: "24px" }}>
                {atsScore >= 75 ? "🎉 Excellent! Your resume is ATS-ready" : atsScore >= 50 ? "⚠️ Good score, has room for improvement" : "❌ Needs significant improvement"}
              </p>
              
              <div style={{ display: "flex", gap: "12px" }}>
                <button onClick={() => { setStep("upload"); setAtsScore(null); }} style={{...uploadBtnStyle, flex: 1, background: "#f0f0f0", color: "#666", border: "none" }}>
                  ← Try Another
                </button>
                <button onClick={() => navigate("/register")} style={{...uploadBtnStyle, flex: 1, border: "none"}}>
                  Sign Up & Improve
                </button>
              </div>
            </div>
          )}

          <div style={featuresStyle}>
            {[
              { icon: "⚡", title: "Instant ATS Scoring", desc: "Get your score in seconds" },
              { icon: "🤖", title: "AI Optimization", desc: "Get suggestions to improve" },
              { icon: "📄", title: "Professional PDF", desc: "Download ATS-optimized resume" },
            ].map((f, i) => (
              <div key={i} style={featureCardStyle}>
                <span style={{ fontSize: "24px" }}>{f.icon}</span>
                <h3 style={{ fontSize: "14px", fontWeight: 600, marginTop: "8px" }}>{f.title}</h3>
                <p style={{ fontSize: "12px", color: "var(--color-text-secondary)", marginTop: "4px" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={visualStyle}>
          <div style={resumePreviewStyle}>
            <div style={{ height: "20px", background: "linear-gradient(135deg, #00d9ff, #c77dff)", borderRadius: "4px", marginBottom: "12px" }}></div>
            <div style={{ height: "12px", background: "#eee", borderRadius: "2px", marginBottom: "8px" }}></div>
            <div style={{ height: "12px", background: "#eee", borderRadius: "2px", marginBottom: "8px", width: "80%" }}></div>
          </div>
          <div style={scoreCardStyle}>
            <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-secondary)" }}>Example Score</span>
            <div style={{ fontSize: "32px", fontWeight: 700, marginTop: "8px", background: "linear-gradient(135deg, #00d9ff, #c77dff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>75%</div>
            <div style={{ height: "4px", background: "#eee", borderRadius: "2px", marginTop: "12px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: "75%", background: "linear-gradient(90deg, #00d9ff, #c77dff)" }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const pageStyle = { minHeight: "100vh", background: "linear-gradient(180deg, #f8f9fa 0%, #f0f3f7 100%)" };
const headerStyle = { padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e5e7eb", background: "#fff" };
const logoStyle = { width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(135deg, #00d9ff, #c77dff)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: "18px" };
const headerBtnStyle = { padding: "8px 20px", borderRadius: "8px", border: "1px solid #e5e7eb", background: "#fff", color: "var(--color-text-primary)", cursor: "pointer", fontWeight: 500, fontSize: "14px" };
const heroContainerStyle = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", padding: "80px 40px", maxWidth: "1200px", margin: "0 auto", alignItems: "center" };
const contentStyle = { display: "flex", flexDirection: "column", gap: "40px" };
const heroTextStyle = { display: "flex", flexDirection: "column", gap: "16px" };
const headingStyle = { fontSize: "48px", fontWeight: 700, lineHeight: 1.2, color: "var(--color-text-primary)" };
const subheadingStyle = { fontSize: "18px", color: "var(--color-text-secondary)", lineHeight: 1.6 };
const uploadZoneStyle = { border: "2px dashed #ddd", borderRadius: "16px", padding: "48px 32px", background: "#f8f9fa", textAlign: "center", cursor: "pointer", transition: "all 0.2s", marginBottom: "16px" };
const uploadBtnStyle = { display: "inline-block", padding: "14px 32px", borderRadius: "8px", background: "linear-gradient(135deg, #00d9ff, #c77dff)", color: "#fff", fontSize: "16px", fontWeight: 600, cursor: "pointer" };
const featuresStyle = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" };
const featureCardStyle = { padding: "20px", borderRadius: "12px", border: "1px solid #e5e7eb", background: "#fff", textAlign: "center" };
const visualStyle = { display: "flex", flexDirection: "column", gap: "20px" };
const resumePreviewStyle = { background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 24px rgba(0, 217, 255, 0.1)" };
const scoreCardStyle = { background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 24px rgba(0, 217, 255, 0.1)" };
