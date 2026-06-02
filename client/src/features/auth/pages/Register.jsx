import "../auth.form.scss";
import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

const DOTS_COUNT = 22;
const DOT_COLORS = ["#e8474c", "#5b7fc4", "#9095a8", "#2e3245"];

const FloatingDots = () => {
  const canvasRef = useRef(null);
  const dotsRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const initDots = () => {
      dotsRef.current = Array.from({ length: DOTS_COUNT }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 2,
        color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        opacity: Math.random() * 0.5 + 0.2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dotsRef.current.forEach((d) => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.globalAlpha = d.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
      });
      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    initDots();
    draw();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="login__dots" />;
};

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { loading, handleRegister } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister({ username, email, password });
    navigate("/");
  };

  if (loading) {
    return (
      <div className="login-state">
        <svg
          className="login-state__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
        <span className="login-state__text">Signing you in...</span>
      </div>
    );
  }
  return (
    <div className="login">
      <FloatingDots />

      {/* LEFT — Hero */}
      <div className="login__left">
        <div className="login__brand">
          <span className="login__brand-dot" />
          <span className="login__brand-name">
            HireCraft <span>AI</span>
          </span>
        </div>

        <div className="login__hero">
          <h1 className="login__headline">
            Land the job
            <br />
            you <em>deserve</em>
          </h1>
          <p className="login__sub">
            AI reads your resume, studies the job description, and builds a
            custom strategy — questions, skill gaps, and a day-by-day prep plan.
          </p>

          <div className="login__stats">
            <div className="login__stat">
              <span className="login__stat-num">94%</span>
              <span className="login__stat-label">match accuracy</span>
            </div>
            <div className="login__stat">
              <span className="login__stat-num">30s</span>
              <span className="login__stat-label">to generate</span>
            </div>
            <div className="login__stat">
              <span className="login__stat-num">7-day</span>
              <span className="login__stat-label">prep roadmap</span>
            </div>
          </div>
        </div>

        <div className="login__features">
          <div className="login__feature">
            <div className="login__feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <div className="login__feature-text">
              <strong>AI-powered question bank</strong>
              <span>
                Tailored technical & behavioral questions based on your actual
                profile
              </span>
            </div>
          </div>

          <div className="login__feature">
            <div className="login__feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
            <div className="login__feature-text">
              <strong>Match score & skill gaps</strong>
              <span>Know exactly where you stand before the interview</span>
            </div>
          </div>

          <div className="login__feature">
            <div className="login__feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="login__feature-text">
              <strong>Day-by-day roadmap</strong>
              <span>Structured plan to close gaps and walk in confident</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — Form */}
      <div className="login__right">
        <div className="login__form-header">
          <div className="login__form-top">
            <div className="login__form-line" />
            <span className="login__form-tag">Welcome to HireCraft AI</span>
          </div>
          <h2 className="login__form-title">Sign Up</h2>
          <p className="login__form-desc">
            Access your personalized interview reports and prep plans.
          </p>
        </div>

        <form className="login__form" onSubmit={handleSubmit}>
          <div className="login__field">
            <label htmlFor="username">Username</label>
            <div className="login__input-wrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                required
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>
          <div className="login__field">
            <label htmlFor="email">Email address</label>
            <div className="login__input-wrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 7 10 7 10-7" />
              </svg>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="login__field">
            <label htmlFor="password">Password</label>
            <div className="login__input-wrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button className="login__submit" type="submit">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            Sign Up
          </button>

          <div className="login__divider">
            <span className="login__divider-line" />
            <span>or</span>
            <span className="login__divider-line" />
          </div>

          <p className="login__register">
            Do you have an account? <Link to="/login">Sign in →</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
