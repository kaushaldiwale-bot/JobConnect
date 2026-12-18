
import { useEffect, useState } from "react";
import { Search, MapPin, BriefcaseBusiness, Clock3 } from "lucide-react";
import api from "../services/api";
import JobCard from "../components/JobCard";
import { useAuth } from "../context/AuthContext";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await api.get("/jobs", {
        params: { search }
      });
      setJobs(response.data);
    } catch (error) {
      setMessage("Unable to load jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchJobs(), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const filteredJobs = jobs.filter(job =>
    jobType === "All" || job.jobType === jobType
  );

  const handleApply = async (jobId) => {
    setMessage("");

    if (!user) {
      setMessage("Please login as a Job Seeker to apply.");
      return;
    }

    if (user.role !== "jobseeker") {
      setMessage("Only Job Seekers can apply.");
      return;
    }

    try {
      const response = await api.post(`/applications/${jobId}`);
      setMessage(response.data.message);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Application failed."
      );
    }
  };

  return (
    <div className="jobs-page">
      <section className="jobs-hero">
        <span className="hero-tag">FIND YOUR NEXT OPPORTUNITY</span>
        <h1>Explore jobs that <span>inspire you.</span></h1>
        <p>Discover opportunities, find your perfect role, and take the next step.</p>

        <div className="jobs-search">
          <Search size={21} />
          <input
            type="text"
            placeholder="Search job title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="jobs-content">
        <div className="jobs-heading">
          <div>
            <h2>Latest Opportunities</h2>
            <p>Find a role that matches your ambition.</p>
          </div>
          <span className="job-count">
            <BriefcaseBusiness size={16} />
            {filteredJobs.length} Jobs Found
          </span>
        </div>

        <div className="job-filters">
          {["All", "Full-time", "Part-time", "Internship"].map(type => (
            <button
              key={type}
              className={jobType === type ? "filter-btn active" : "filter-btn"}
              onClick={() => setJobType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {message && <p className="notice">{message}</p>}

        {loading ? (
          <p className="jobs-empty">Loading opportunities...</p>
        ) : filteredJobs.length === 0 ? (
          <div className="jobs-empty">
            <BriefcaseBusiness size={38} />
            <h3>No jobs found</h3>
            <p>Try another search or check back later.</p>
          </div>
        ) : (
          <div className="jobs-grid">
            {filteredJobs.map(job => (
              <JobCard
                key={job._id}
                job={job}
                onApply={handleApply}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Jobs;


