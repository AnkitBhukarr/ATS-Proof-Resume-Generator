import React from "react";
import { useSelector } from "react-redux";
import ResumeForm from "./ResumeForm";
import ResumeTemplate from "../resume/ResumeTemplate";
import ATSScoreCard from "../ai/ATSScoreCard";

export default function SplitLayout() {
  const resume = useSelector(s => s.resume.current);
  const { extractedKeywords } = useSelector(s => s.resume);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "24px", minHeight: "calc(100vh - 64px)", background: "#f8f9fa" }}>
      <div style={{ overflowY: "auto", maxHeight: "calc(100vh - 64px)" }}>
        <ResumeForm />
      </div>

      <div style={{ overflowY: "auto", maxHeight: "calc(100vh - 64px)", display: "flex", flexDirection: "column", gap: "16px" }}>
        <ATSScoreCard />
        <ResumeTemplate resume={resume} highlightKeywords={extractedKeywords} />
      </div>
    </div>
  );
}
