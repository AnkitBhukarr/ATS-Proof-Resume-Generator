import React from "react";
import { useSelector } from "react-redux";
import ATSScoreCard from "./ATSScoreCard";
import ResumeTemplate from "../resume/ResumeTemplate";

export default function LivePreview() {
  const resume = useSelector(s => s.resume.current);
  const { atsScore, extractedKeywords } = useSelector(s => s.resume);

  return (
    <div style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      overflowY: "auto",
      padding: "16px",
    }}>
      {atsScore && <ATSScoreCard />}
      <ResumeTemplate resume={resume} highlightKeywords={extractedKeywords} />
    </div>
  );
}
