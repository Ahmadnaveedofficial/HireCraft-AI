import React, { useState, useEffect } from "react";
import "../style/interview.scss";
import { useInterview } from "../hooks/useInterview.js";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

const ChevronDown = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={`q-card__chevron${open ? " q-card__chevron--open" : ""}`}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ScoreRing = ({ score = 0 }) => {
  const r = 30;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? "#4caf82" : score >= 50 ? "#e09a3a" : "#e8474c";

  return (
    <div className="score-ring">
      <svg viewBox="0 0 80 80" className="score-ring__svg">
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#2e3245"
          strokeWidth="7"
        />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 40 40)"
        />
        <text
          x="40"
          y="45"
          textAnchor="middle"
          className="score-ring__value"
          fontSize="17"
          fontWeight="800"
        >
          {score}%
        </text>
      </svg>
      <span className="score-ring__label">Match Score</span>
    </div>
  );
};

const icons = {
  technical: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  behavioral: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  roadmap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
};

const QuestionCard = ({ index, question, intention, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`q-card${open ? " q-card--open" : ""}`}
      onClick={() => setOpen(!open)}
    >
      <div className="q-card__header">
        <span className="q-card__num">Q{index + 1}</span>
        <span className="q-card__q">{question}</span>
        <ChevronDown open={open} />
      </div>

      {open && (
        <>
          <div className="q-card__intention">
            <strong>Interviewer's Intent</strong>
            {intention}
          </div>

          <div className="q-card__answer">
            <strong>Suggested Answer</strong>
            {answer}
          </div>
        </>
      )}
    </div>
  );
};

const DayCard = ({ day, focus, tasks = [], isLast }) => {
  return (
    <div className="day-card">
      <div className="day-card__connector">
        <div className="day-card__circle">
          <span>{day}</span>
        </div>
        {!isLast && <div className="day-card__line" />}
      </div>
      <div className="day-card__content">
        <h3 className="day-card__focus">
          Day {day} &nbsp;<span>{focus}</span>
        </h3>
        <ul className="day-card__tasks">
          {tasks.map((task, index) => (
            <li key={index} className="day-card__task">
              {task}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
const Interview = () => {
  const [activeTab, setActiveTab] = useState("technical");

  const params = useParams();
  const interviewId = params.interviewId || params.id;

  const { report, loading, fetchReportById ,downloadResumePdf} = useInterview();
  const navigate = useNavigate();

  useEffect(() => {
    if (interviewId) {
      fetchReportById(interviewId);
    }
  }, [interviewId]);

  const data = report?.data || report;
  if (loading) {
    return (
      <div className="interview-state">
        <div className="interview-state__ring">
          <svg viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke="#2e3245"
              strokeWidth="6"
            />
            <circle
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke="#e8474c"
              strokeWidth="6"
              strokeDasharray="60 130"
              strokeLinecap="round"
              transform="rotate(-90 40 40)"
              className="interview-state__arc"
            />
          </svg>
          {/* <span className="interview-state__ring-label">&lt;&gt;</span> */}
        </div>
        <span className="interview-state__text">Analyzing your profile...</span>
        <span className="interview-state__sub">
          Building your interview strategy
        </span>
        <div className="interview-state__dots">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="interview-state">
        <div className="interview-state__icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e8474c"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <span className="interview-state__text">Report not found</span>
        <span className="interview-state__sub">
          This report may have been removed or never existed
        </span>
        <button className="interview-state__back" onClick={() => navigate("/")}>
          ← Back to Home
        </button>
      </div>
    );
  }
  const matchScore = data.matchScore || 0;
  const technicalQuestions = data.technicalQuestions || [];
  const behavioralQuestions = data.behavioralQuestions || [];
  const skillGaps = data.skillGaps || [];
  const preparationPlans = data.preparationPlans || [];

  const navItems = [
    {
      id: "technical",
      label: "Technical Questions",
      icon: icons.technical,
      count: technicalQuestions.length,
    },
    {
      id: "behavioral",
      label: "Behavioral Questions",
      icon: icons.behavioral,
      count: behavioralQuestions.length,
    },
    {
      id: "roadmap",
      label: "Road Map",
      icon: icons.roadmap,
      count: preparationPlans.length,
    },
  ];

  const renderMain = () => {
    if (activeTab === "technical") {
      return (
        <>
          <h2 className="interview__section-title">Technical Questions</h2>

          {technicalQuestions.map((question, index) => (
            <QuestionCard key={index} index={index} {...question} />
          ))}
        </>
      );
    }

    if (activeTab === "behavioral") {
      return (
        <>
          <h2 className="interview__section-title">Behavioral Questions</h2>

          {behavioralQuestions.map((question, index) => (
            <QuestionCard key={index} index={index} {...question} />
          ))}
        </>
      );
    }

    if (activeTab === "roadmap") {
      return (
        <>
          <h2 className="interview__section-title">Preparation Road Map</h2>

          <div className="roadmap">
            {preparationPlans.map((plan, index) => (
              <DayCard
                key={plan.day || index}
                day={plan.day}
                focus={plan.focus}
                tasks={plan.tasks}
                isLast={index === preparationPlans.length - 1}
              />
            ))}
          </div>
        </>
      );
    }

    return null;
  };

  return (
    <div className="interview">
      <div className="interview__topbar">
        <span
          className="red-dot"
          style={{ 
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: "#e8474c",
            display: "inline-block",
          }}
        />
        <button className="interview__home-btn" onClick={() => navigate("/")}>
          <h2>
            HireCraft AI <span>Strategy</span>
          </h2>
        </button>

        <div className="interview__match-badge">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          Match Score: {matchScore}%
        </div>
      </div>

      <div className="interview__body">
        <aside className="interview__sidebar">
          <span className="interview__sidebar-label">Sections</span>

          {navItems.map((item) => (
            <div
              key={item.id}
              className={`interview__nav-item${
                activeTab === item.id ? " interview__nav-item--active" : ""
              }`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              {item.label}
              <span className="interview__nav-count">{item.count}</span>
            </div>
          ))}
          <button 
          onClick={()=>{downloadResumePdf(interviewId)}}
          className="interview__download-btn">
            <div className="download-btn__inner">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </div>
          </button>
        </aside>

        <main className="interview__main">{renderMain()}</main>

        <aside className="interview__right">
          <ScoreRing score={matchScore} />

          <div className="right-sep" />

          <div>
            <p className="interview__right-title">Skill Gaps</p>

            <div className="skill-gaps">
              {skillGaps.map((gap, index) => (
                <span
                  key={index}
                  className={`skill-tag skill-tag--${gap.severity || "medium"}`}
                >
                  {gap.skill}
                </span>
              ))}
            </div>

            <div className="severity-legend">
              <div className="severity-legend__item">
                <span className="severity-legend__dot severity-legend__dot--high" />
                High priority
              </div>

              <div className="severity-legend__item">
                <span className="severity-legend__dot severity-legend__dot--medium" />
                Medium priority
              </div>

              <div className="severity-legend__item">
                <span className="severity-legend__dot severity-legend__dot--low" />
                Low priority
              </div>
            </div>
          </div>

          <div className="right-sep" />

          <div>
            <p className="interview__right-title">Quick Stats</p>

            <div className="severity-legend">
              <div className="severity-legend__item">
                <span
                  className="severity-legend__dot"
                  style={{ background: "#5b7fc4" }}
                />
                {technicalQuestions.length} Technical Qs
              </div>

              <div className="severity-legend__item">
                <span
                  className="severity-legend__dot"
                  style={{ background: "#9095a8" }}
                />
                {behavioralQuestions.length} Behavioral Qs
              </div>

              <div className="severity-legend__item">
                <span
                  className="severity-legend__dot"
                  style={{ background: "#e8474c" }}
                />
                {preparationPlans.length}-Day Prep Plan
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Interview;
