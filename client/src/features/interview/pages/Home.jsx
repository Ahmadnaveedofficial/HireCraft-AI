import { useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth.js";

const Home = () => {
  const { loading, generateReport, reports} = useInterview(); 
  const {user, handleLogout} = useAuth();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resumeFile, setResumeFile] = useState(null); 
  const resumeInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setResumeFile(file);
  };

  const handleRemoveFile = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setResumeFile(null);
    resumeInputRef.current.value = "";
  };
  const handleLogoutClick = async () => {
  await handleLogout();
  navigate("/login", { replace: true });
};

  const handleGenerateReport = async () => {
    const data = await generateReport({ jobDescription, selfDescription, resumeFile });
    navigate(`/interview/${data._id}`);
  };

  return (
    <main className="home">

      {/* ── Navbar ── */}
     <nav className="home__navbar">
  <div className="home__navbar--logo">
    <span className="logo-icon">    <span
          className="red-dot"
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: "#e8474c",
            display: "inline-block",
          }}
        /></span>
    <span className="logo-text"> HireCraft AI <span>Strategy</span></span>
  </div>

  {user && (
    <div className="home__navbar--profile">
      <div className="user-avatar">
        {user.username?.charAt(0).toUpperCase()}
      </div>
      <span className="user-name">{user.username}</span>
      <button className="logout-btn" onClick={handleLogoutClick}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        Logout
      </button>
    </div>
  )}
</nav>

      <div className="home__header">
        <h1>
          Create Your Custom <span>Interview Plan</span>
        </h1>
        <p>
          Let our AI analyze the job requirements and your unique profile to
          build a winning strategy.
        </p>
      </div>

      <div className="panels-wrapper">
        <div className="interview-input-group">
          {/* LEFT: Job Description */}
          <div className="left">
            <div className="panel-header">
              <span className="red-dot" />
              <span className="panel-title">Target Job Description</span>
              <span className="badge badge--required">Required</span>
            </div>
            <textarea
              onChange={(e) => setJobDescription(e.target.value)}
              name="jobDescription"
              id="jobDescription"
              placeholder={`Paste the full job description here...\ne.g. "Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design..."`}
            />
            <p className="char-count">{jobDescription.length} / 500 chars</p>
          </div>

          {/* RIGHT: Your Profile */}
          <div className="right">
            <div className="panel-header">
              <svg className="person-icon" viewBox="0 0 24 24" fill="none" stroke="#5b7fc4" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="panel-title">Your Profile</span>
            </div>

            {/* Upload */}
            <div className="input-group">
              <div className="upload-label-row">
                <span>Upload Resume</span>
                <span className="badge badge--recommended">Recommended</span>
              </div>

              {resumeFile ? (
                /* ── File uploaded — naam dikhao ── */
                <div className="upload-zone upload-zone--uploaded">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#6bc98a" strokeWidth="1.8" className="upload-icon">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="upload-zone__filename">{resumeFile.name}</span>
                  <span className="upload-zone__hint">
                    {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                  <button className="remove-file-btn" onClick={handleRemoveFile}>
                    ✕
                  </button>
                </div>
              ) : (
                /* ── Default upload zone ── */
                <label className="upload-zone" htmlFor="resume">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e8474c" strokeWidth="1.8" className="upload-icon">
                    <polyline points="16 16 12 12 8 16" />
                    <line x1="12" y1="12" x2="12" y2="21" />
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                  </svg>
                  <span className="upload-zone__text">Click to upload or drag &amp; drop</span>
                  <span className="upload-zone__hint">PDF (Max 10MB)</span>
                </label>
              )}

              <input
                ref={resumeInputRef}
                hidden
                type="file"
                id="resume"
                name="resume"
                accept=".pdf"
                onChange={handleFileChange}
              />
            </div>

            <div className="or-divider"><span>or</span></div>

            <div className="input-group">
              <label className="sub-label" htmlFor="selfDescription">
                Quick Self-Description
              </label>
              <textarea
                onChange={(e) => setSelfDescription(e.target.value)}
                name="selfDescription"
                id="selfDescription"
                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
              />
            </div>

            <div className="notice">
              <svg viewBox="0 0 24 24" fill="none" stroke="#5b7fc4" strokeWidth="2" className="notice__icon">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>
                Either a <strong>Resume</strong> or a{" "}
                <strong>Self Description</strong> is required to generate a personalized plan.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="home__cta">
        <p className="home__cta--note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="note-icon">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          AI-Powered Strategy Generation · Approx 30s
        </p>
        <button className="primary-button" onClick={handleGenerateReport} disabled={loading}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          {loading ? "Generating..." : "Generate My Interview Strategy"}
        </button>
        <p className="home__cta--sub">Your data is processed securely and never stored.</p>
      </div>

      {reports && reports.length > 0 && (
        <div className="recent-reports">
          <div className="recent-reports__header">
            <div className="recent-reports__title">
              <span className="red-dot" />
              <span className="panel-title">Recent Reports</span>
              <span className="badge">{reports.length}</span>
            </div>
          </div>
          <div className="reports-grid">
            {reports.map(report => (
              <div className="report-card" key={report._id} onClick={() => navigate(`/interview/${report._id}`)}>
                <div className="report-card__top">
                  <span className="report-card__title">{report.title}</span>
                  {report.matchScore != null && (
                    <span className={`report-score report-score--${report.matchScore >= 70 ? 'high' : report.matchScore >= 40 ? 'medium' : 'low'}`}>
                      {report.matchScore}%
                    </span>
                  )}
                </div>
                {report.skillGaps?.length > 0 && (
                  <div className="report-card__skills">
                    {report.skillGaps.slice(0, 3).map((sg, i) => (
                      <span key={i} className={`skill-pill skill-pill--${sg.severity}`}>{sg.skill}</span>
                    ))}
                    {report.skillGaps.length > 3 && (
                      <span className="skill-pill skill-pill--more">+{report.skillGaps.length - 3}</span>
                    )}
                  </div>
                )}
                <div className="report-card__divider" />
                <div className="report-card__meta">
                  <span className="report-card__date">
                    {new Date(report.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="report-card__open">Open →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="home__links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Help Center</a>
      </div>
    </main>
  );
};

export default Home;