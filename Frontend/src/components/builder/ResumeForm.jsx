import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatePersonal, setJdText } from "../../store/resumeSlice";
import MagicButton from "../ai/MagicButton";

export default function ResumeForm() {
  const dispatch = useDispatch();
  const resume = useSelector(s => s.resume.current);
  const jdText = useSelector(s => s.resume.jdText);
  const [activeTab, setActiveTab] = useState("Personal");
  const [newSkill, setNewSkill] = useState("");

  return (
    <div style={{ background: "#fff", padding: "20px", borderRadius: "8px" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", borderBottom: "1px solid #e5e7eb", paddingBottom: "10px", flexWrap: "wrap" }}>
        {["Personal", "Education","Experience", "Skills", "JD Match"].map(tab => (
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
          <input type="text" placeholder="Your name" style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd" }} />
          
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Email</label>
          <input type="email" placeholder="your@email.com" style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd" }} />

          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Mobile Number</label>
          <input type="tel" placeholder="+91 9876543210" style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd" }} />

          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Location</label>
          <input type="text" placeholder="City, State" style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd" }} />

          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Professional Summary</label>
          <textarea placeholder="Your professional background..." style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", minHeight: "80px" }} />
        </div>
      )}

      {activeTab === "Education" && (
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>School/University</label>
          <input type="text" placeholder="e.g., NIT Hamirpur" style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "4px", border: "1px solid #ddd" }} />
          
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Degree</label>
          <input type="text" placeholder="e.g., B.Tech in Computer Science" style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "4px", border: "1px solid #ddd" }} />
          
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Year</label>
          <input type="text" placeholder="2024-2028" style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd" }} />
          
          <button style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "none", background: "#00d9ff", color: "#fff", cursor: "pointer", fontWeight: "bold" }}>
            + Add Education
          </button>
        </div>
      )}

      {activeTab === "Experience" && (
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Job Title</label>
          <input type="text" placeholder="e.g., Data Engineer" style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "4px", border: "1px solid #ddd" }} />
          
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Company</label>
          <input type="text" placeholder="e.g., Google" style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "4px", border: "1px solid #ddd" }} />
          
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Bullet Point</label>
          <textarea placeholder="Describe your achievement..." style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd", minHeight: "60px" }} />
          
          <button style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "none", background: "#00d9ff", color: "#fff", cursor: "pointer", fontWeight: "bold" }}>
            + Add Experience
          </button>
        </div>
      )}

      {activeTab === "Skills" && (
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Add Skill</label>
          <input
            type="text"
            placeholder="e.g., Python"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "8px", borderRadius: "4px", border: "1px solid #ddd" }}
          />

          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Proficiency Level</label>
          <select style={{ width: "100%", padding: "8px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ddd" }}>
            <option>Expert</option>
            <option>Advanced</option>
            <option>Intermediate</option>
            <option>Beginner</option>
          </select>
          
          <button style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "none", background: "#00d9ff", color: "#fff", cursor: "pointer", fontWeight: "bold" }}>
            + Add Skill
          </button>
        </div>
      )}

      {activeTab === "JD Match" && (
        <div>
          <label style={{ fontSize: "12px", fontWeight: "bold", color: "#666" }}>Paste Job Description</label>
          <textarea
            placeholder="Paste job description here..."
            value={jdText}
            onChange={(e) => dispatch(setJdText(e.target.value))}
            style={{ width: "100%", padding: "10px", minHeight: "150px", borderRadius: "4px", border: "1px solid #ddd", marginBottom: "12px", fontSize: "12px" }}
          />
          <MagicButton mode="analyze" />
        </div>
      )}

      <p style={{ fontSize: "11px", color: "#999", marginTop: "16px" }}>💡 Tip: Complete all sections for best results</p>
    </div>
  );
}
