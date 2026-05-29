const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("cf_session");
  let sessionData = null;
  
  if (token) {
    try {
      sessionData = JSON.parse(token);
    } catch {
      localStorage.removeItem("cf_session");
    }
  }

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Add token from parsed session data
  if (sessionData?.token) {
    headers.Authorization = `Bearer ${sessionData.token}`;
  }

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers,
      ...options,
    });

    if (!res.ok) {
      const error = new Error(`API error ${res.status}`);
      error.status = res.status;
      throw error;
    }

    return res.json();
  } catch (err) {
    console.error("API Error:", err);
    throw err;
  }
}

// AI endpoints
export const analyzeJD = (jdText) =>
  request("/ai/analyze-jd", { method: "POST", body: JSON.stringify({ jdText, feature: "analyze-jd" }) });

export const rewriteBullet = ({ bullet, keywords, role }) =>
  request("/ai/rewrite-bullet", { method: "POST", body: JSON.stringify({ bullet, keywords, role, feature: "rewrite-bullet" }) });

export const generateCoverLetter = ({ resume, jd, company, role }) =>
  request("/ai/cover-letter", { method: "POST", body: JSON.stringify({ resume, jd, company, role, feature: "cover-letter" }) });

// Resume endpoints
export const saveResumeToDB = (resume) =>
  request("/resumes", { method: "POST", body: JSON.stringify({ resume }) });

export const getSavedResumes = () =>
  request("/resumes");

// PDF
export const downloadPDF = async (resume) => {
  const token = localStorage.getItem("cf_session");
  let sessionData = null;
  
  if (token) {
    try {
      sessionData = JSON.parse(token);
    } catch {
      localStorage.removeItem("cf_session");
    }
  }

  const res = await fetch(`${BASE_URL}/pdf/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(sessionData?.token ? { Authorization: `Bearer ${sessionData.token}` } : {}),
    },
    body: JSON.stringify({ resume }),
  });

  if (!res.ok) throw new Error("PDF generation failed");
  
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${resume.personal?.name || "resume"}-careerforge.pdf`;
  a.click();
  URL.revokeObjectURL(url);
};

// Auth
export const loginUser = (email, password) =>
  request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });

export const registerUser = (name, email, password) =>
  request("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
