import React from "react";
import { useSelector } from "react-redux";

export default function ATSScoreCard() {
  const { atsScore } = useSelector(s => s.resume);

  // Only show if score exists and is not null/undefined
  if (!atsScore || atsScore.score === undefined || atsScore.score === null) {
    return null;
  }

  const score = atsScore.score || 0;
  const matched = atsScore.matched?.length || 0;

  return (
    <div style={{
      background: "#fff",
      borderRadius: "12px",
      padding: "24px",
      boxShadow: "0 4px 24px rgba(0, 217, 255, 0.1)",
      marginBottom: "16px",
      border: "1px solid #e5e7eb",
    }}>
      <div style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "8px" }}>
        ATS SCORE
      </div>
      
      <div style={{ 
        fontSize: "48px", 
        fontWeight: 700, 
        background: "linear-gradient(135deg, #00d9ff, #c77dff)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        marginBottom: "12px",
      }}>
        {score}%
      </div>

      <div style={{ height: "6px", background: "#e5e7eb", borderRadius: "3px", overflow: "hidden", marginBottom: "12px" }}>
        <div style={{
          height: "100%",
          width: `${score}%`,
          background: "linear-gradient(90deg, #00d9ff, #c77dff)",
          transition: "width 0.3s ease",
        }}></div>
      </div>

      <div style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
        {matched} keywords matched
      </div>

      <div style={{
        marginTop: "16px",
        fontSize: "12px",
        color: "var(--color-text-tertiary)",
      }}>
        {score >= 75 && "🎉 Excellent match!"}
        {score >= 50 && score < 75 && "⚠️ Good match, could improve"}
        {score < 50 && "❌ Needs improvement"}
      </div>
    </div>
  );
}
