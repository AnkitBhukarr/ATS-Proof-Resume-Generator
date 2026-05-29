import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

export default function AttemptCounter() {
  const { plan } = useSelector(s => s.user);
  const [remaining, setRemaining] = useState(10);

  useEffect(() => {
    // On API call, update remaining count
    const handleApiResponse = (event) => {
      const data = event.detail;
      if (data.remaining !== undefined) {
        setRemaining(data.remaining);
      }
    };

    window.addEventListener("api-response", handleApiResponse);
    return () => window.removeEventListener("api-response", handleApiResponse);
  }, []);

  if (plan === "pro") return null; // Don'"'"'t show for Pro users

  return (
    <div style={{
      padding: "12px 16px",
      borderRadius: "10px",
      background: remaining <= 2 ? "#fee" : "#f0f3f7",
      border: `1px solid ${remaining <= 2 ? "#fcc" : "#e5e7eb"}`,
      fontSize: "13px",
      color: remaining <= 2 ? "#c33" : "#666",
      fontFamily: "var(--font-sans)",
      marginBottom: "16px"
    }}>
      {remaining <= 0 ? (
        <strong>❌ Free limit reached. Upgrade to Pro for unlimited AI features.</strong>
      ) : (
        <strong>⚡ {remaining} AI attempts remaining this month</strong>
      )}
    </div>
  );
}
