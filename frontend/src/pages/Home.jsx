
import { Link } from "react-router-dom";
import {
  Search,
  ArrowRight,
  BriefcaseBusiness,
  Users,
  Building2,
  Sparkles,
  CheckCircle2
} from "lucide-react";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={15} /> YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Find a job that
            <br />
            <span>feels right.</span>
          </h1>

          <p>
            Discover opportunities, connect with amazing companies,
            and build a career you truly love.
          </p>

          <div className="hero-buttons">
            <Link to="/jobs" className="primary-btn">
              <Search size={18} /> Explore Jobs
              <ArrowRight size={18} />
            </Link>

            <Link to="/register" className="secondary-btn">
              Create Account
            </Link>
          </div>

          <div className="hero-trust">
            <span><CheckCircle2 size={16} /> Easy registration</span>
            <span><CheckCircle2 size={16} /> Track applications</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-decoration decoration-one"></div>
          <div className="visual-decoration decoration-two"></div>

          <div className="welcome-card">
            <div className="welcome-icon">
              <BriefcaseBusiness size={30} />
            </div>
            <span className="welcome-label">YOUR CAREER JOURNEY</span>
            <h2>Dream big.<br />Start here.</h2>
            <p>Great opportunities are waiting for you.</p>

            <div className="welcome-bottom">
              <span className="avatar avatar-one">J</span>
              <span className="avatar avatar-two">C</span>
              <span className="avatar avatar-three">T</span>
              <span className="people-text">Your future starts today!</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span className="hero-tag">WHY JOBCONNECT?</span>
          <h2>A simpler way to find your next opportunity.</h2>
          <p>Everything you need to take the next step in your career.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card feature-lavender">
            <div className="feature-icon"><Search size={25} /></div>
            <h3>Discover Jobs</h3>
            <p>Explore job opportunities that match your skills and interests.</p>
          </div>

          <div className="feature-card feature-pink">
            <div className="feature-icon"><Building2 size={25} /></div>
            <h3>Connect with Recruiters</h3>
            <p>Find companies and connect with recruiters looking for talent.</p>
          </div>

          <div className="feature-card feature-mint">
            <div className="feature-icon"><Users size={25} /></div>
            <h3>Track Applications</h3>
            <p>Keep track of your applications and stay updated on their status.</p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <h2>Your next opportunity is waiting.</h2>
        <p>Take the first step towards your dream career today.</p>
        <Link to="/jobs" className="primary-btn">
          Find Your Job <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Home;
