import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatePersonal, setJdText } from "../../store/resumeSlice";
import MagicButton from "../ai/MagicButton";

export default function ResumeForm() {
  const dispatch = useDispatch();
  const resume = useSelector(s => s.resume.current);
  const jdText = useSelector(s => s.resume.jdText);
  const [activeTab, setActiveTab] = useState("Personal");

  const handlePersonalChange = (field, value) => {
    dispatch(updatePersonal({ [field]: value }));
  };

  return (
    <div style={{ background: "#fff", padding: "20px", borderRadius: "8px" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", borderBottom: "1px solid #e5e7eb", paddingBottom: "10px", flexWrap: "wrap" }}>
        {["Personal", "Skills", "JD Match"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 16px",
              border: "none",
              background: activeTab === tab ? "#00d9ff" : "transparent",
              color: activeTab === tab ? "#fff" : "#666",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 500,
              fontSize: "12px",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Personal" && (
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Full Name</label>
          <input 
            type="text" 
            placeholder="Your name"
            value={resume.personal?.name || ""}
            onChange={(e) => handlePersonalChange("name", e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", fontFamily: "var(--font-sans)" }}
          />
          
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Email</label>
          <input 
            type="email" 
            placeholder="your@email.com"
            value={resume.personal?.email || ""}
            onChange={(e) => handlePersonalChange("email", e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", fontFamily: "var(--font-sans)" }}
          />

          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Mobile Number</label>
          <input 
            type="tel" 
            placeholder="+91 9876543210"
            value={resume.personal?.phone || ""}
            onChange={(e) => handlePersonalChange("phone", e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", fontFamily: "var(--font-sans)" }}
          />

          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Location</label>
          <input 
            type="text" 
            placeholder="City, State"
            value={resume.personal?.location || ""}
            onChange={(e) => handlePersonalChange("location", e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", fontFamily: "var(--font-sans)" }}
          />

          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Professional Summary</label>
          <textarea 
            placeholder="Your professional background..."
            value={resume.personal?.summary || ""}
            onChange={(e) => handlePersonalChange("summary", e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", minHeight: "80px", fontFamily: "var(--font-sans)" }}
          />
        </div>
      )}

      {activeTab === "Skills" && (
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Add Skill (comma separated)</label>
          <textarea 
            placeholder="e.g., Python, JavaScript, React, AWS"
            value={resume.skills?.join(", ") || ""}
            onChange={(e) => {
              const skills = e.target.value.split(",").map(s => s.trim()).filter(s => s);
              dispatch({ type: "resume/setSkills", payload: skills });
            }}
            style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", minHeight: "80px", fontFamily: "var(--font-sans)" }}
          />
        </div>
      )}

      {activeTab === "JD Match" && (
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Paste Job Description</label>
          <textarea
            placeholder="Paste job description here..."
            value={jdText}
            onChange={(e) => dispatch(setJdText(e.target.value))}
            style={{ width: "100%", padding: "10px", minHeight: "150px", borderRadius: "4px", border: "1px solid #ddd", marginBottom: "12px", fontSize: "12px", fontFamily: "var(--font-sans)" }}
          />
          <MagicButton mode="analyze" />
        </div>
      )}

      <p style={{ fontSize: "11px", color: "#999", marginTop: "16px" }}>💡 Tip: See changes in real-time on the right</p>
    </div>
  );
}
