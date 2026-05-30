import React from "react";

export default function ResumeTemplate({ resume, highlightKeywords = [] }) {
  if (!resume) return null;

  return (
    <div style={{
      background: "#fff",
      padding: "32px",
      borderRadius: "8px",
      fontFamily: "Georgia, serif",
      lineHeight: 1.6,
      fontSize: "12px",
      color: "#333",
    }}>
      {/* Header */}
      <div style={{ marginBottom: "16px", borderBottom: "2px solid #00d9ff", paddingBottom: "8px" }}>
        <h1 style={{ margin: "0 0 4px", fontSize: "20px", fontWeight: "bold" }}>
          {resume.personal?.name || "Your Name"}
        </h1>
        <div style={{ margin: 0, color: "#666", fontSize: "11px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {resume.personal?.email && <span>{resume.personal.email}</span>}
          {resume.personal?.phone && <span>{resume.personal.phone}</span>}
          {resume.personal?.location && <span>{resume.personal.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {resume.personal?.summary && (
        <div style={{ marginBottom: "12px" }}>
          <h3 style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px", color: "#00d9ff" }}>PROFESSIONAL SUMMARY</h3>
          <p style={{ margin: "0 0 8px", fontSize: "11px", lineHeight: 1.5 }}>
            {resume.personal.summary}
          </p>
        </div>
      )}

      {/* Skills */}
      {resume.skills && resume.skills.length > 0 && (
        <div style={{ marginBottom: "12px" }}>
          <h3 style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px", color: "#00d9ff" }}>SKILLS</h3>
          <div style={{ fontSize: "11px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {resume.skills.map((skill, i) => (
              <span 
                key={i} 
                style={{
                  background: highlightKeywords.includes(skill) ? "#e8f5e9" : "#f5f5f5",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  border: highlightKeywords.includes(skill) ? "1px solid #4caf50" : "1px solid #ddd",
                  color: highlightKeywords.includes(skill) ? "#2e7d32" : "#666",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {resume.education && resume.education.length > 0 && (
        <div style={{ marginBottom: "12px" }}>
          <h3 style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px", color: "#00d9ff" }}>EDUCATION</h3>
          {resume.education.map((edu, i) => (
            <div key={i} style={{ fontSize: "11px", marginBottom: "6px" }}>
              <strong>{edu.school}</strong> • {edu.degree}
              {edu.year && <span style={{ float: "right" }}>{edu.year}</span>}
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
      {resume.experience && resume.experience.length > 0 && (
        <div>
          <h3 style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px", color: "#00d9ff" }}>EXPERIENCE</h3>
          {resume.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "12px", fontSize: "11px" }}>
              <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
                {exp.role} at {exp.company}
              </div>
              {exp.bullets && exp.bullets.map((bullet, j) => (
                <div key={j} style={{ marginLeft: "12px", marginBottom: "4px" }}>
                  • {bullet}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
