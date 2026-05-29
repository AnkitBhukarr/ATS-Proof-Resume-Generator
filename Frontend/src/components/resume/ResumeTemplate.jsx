import React from "react";

export default function ResumeTemplate({ resume, highlightKeywords = [] }) {
  return (
    <div style={{
      background: "#fff",
      padding: "32px",
      borderRadius: "8px",
      fontFamily: "Georgia, serif",
      lineHeight: 1.6,
      fontSize: "12px",
    }}>
      <div style={{ marginBottom: "16px", borderBottom: "2px solid #00d9ff", paddingBottom: "8px" }}>
        <h1 style={{ margin: "0 0 4px", fontSize: "20px" }}>{resume?.personal?.name || "Your Name"}</h1>
        <p style={{ margin: 0, color: "#666", fontSize: "11px" }}>{resume?.personal?.email || "email@example.com"}</p>
      </div>

      {resume?.personal?.summary && (
        <div style={{ marginBottom: "12px" }}>
          <h3 style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>SUMMARY</h3>
          <p style={{ margin: 0, fontSize: "11px" }}>{resume.personal.summary}</p>
        </div>
      )}

      {resume?.education && resume.education.length > 0 && (
        <div style={{ marginBottom: "12px" }}>
          <h3 style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>EDUCATION</h3>
          {resume.education.map((edu, i) => (
            <div key={i} style={{ fontSize: "11px", marginBottom: "6px" }}>
              <strong>{edu.school}</strong> - {edu.degree} ({edu.year})
            </div>
          ))}
        </div>
      )}

      {resume?.skills && resume.skills.length > 0 && (
        <div>
          <h3 style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>SKILLS</h3>
          <p style={{ margin: 0, fontSize: "11px" }}>{resume.skills.join(", ")}</p>
        </div>
      )}
    </div>
  );
}
