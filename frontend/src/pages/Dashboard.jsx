
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Users,
  FileText,
  PlusCircle,
  MapPin,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  Save,
  X
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  title: "",
  company: "",
  location: "",
  description: "",
  salary: "",
  jobType: "Full-time",
  skills: ""
};

function Dashboard() {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const fetchData = async () => {
    try {
      setLoading(true);
      setMessage("");

      if (user.role === "recruiter") {
        const [jobResponse, applicationResponse] = await Promise.all([
          api.get("/jobs"),
          api.get("/applications/recruiter")
        ]);

        const myJobs = jobResponse.data.filter(
          job =>
            String(job.recruiter?._id || job.recruiter) ===
            String(user._id)
        );

        setJobs(myJobs);
        setApplications(applicationResponse.data);
      } else {
        const response = await api.get("/applications/my");
        setApplications(response.data);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const getJobData = () => ({
    ...form,
    skills: form.skills
      .split(",")
      .map(skill => skill.trim())
      .filter(Boolean)
  });

  const resetForm = () => {
    setForm(initialForm);
    setEditingJobId(null);
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    try {
      const response = await api.post("/jobs", getJobData());
      setMessage(response.data.message || "Job posted successfully!");
      resetForm();
      await fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to post job."
      );
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (job) => {
    setEditingJobId(job._id);

    setForm({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      description: job.description || "",
      salary: job.salary || "",
      jobType: job.jobType || "Full-time",
      skills: (job.skills || []).join(", ")
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateJob = async (e) => {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    try {
      const response = await api.put(
        `/jobs/${editingJobId}`,
        getJobData()
      );

      setMessage(response.data.message || "Job updated successfully!");
      resetForm();
      await fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update job."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmed) return;

    setMessage("");

    try {
      const response = await api.delete(`/jobs/${jobId}`);
      setMessage(response.data.message || "Job deleted successfully.");

      if (editingJobId === jobId) resetForm();

      await fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete job."
      );
    }
  };

  const updateStatus = async (applicationId, status) => {
    setMessage("");

    try {
      const response = await api.patch(
        `/applications/${applicationId}/status`,
        { status }
      );

      setMessage(response.data.message);
      await fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Status update failed."
      );
    }
  };

  if (!user) {
    return <div className="page-container">Please login first.</div>;
  }

  if (loading) {
    return <div className="page-container">Loading dashboard...</div>;
  }

  if (user.role === "recruiter") {
    return (
      <div className="dashboard-page">
        <section className="dashboard-header">
          <div>
            <span className="hero-tag">RECRUITER WORKSPACE</span>
            <h1>Welcome back, {user.name}!</h1>
            <p>
              Manage your job listings and discover talented candidates.
            </p>
          </div>

          <div className="dashboard-header-icon">
            <BriefcaseBusiness size={35} />
          </div>
        </section>

        <div className="dashboard-content">
          {message && <p className="notice">{message}</p>}

          <div className="stats-grid">
            <div className="stat-card stat-purple">
              <BriefcaseBusiness size={25} />
              <p>Total Jobs Posted</p>
              <h2>{jobs.length}</h2>
            </div>

            <div className="stat-card stat-pink">
              <Users size={25} />
              <p>Total Applicants</p>
              <h2>{applications.length}</h2>
            </div>

            <div className="stat-card stat-mint">
              <FileText size={25} />
              <p>Pending Applications</p>
              <h2>
                {applications.filter(app => app.status === "Pending").length}
              </h2>
            </div>
          </div>

          <section className="dashboard-panel">
            <h2>
              {editingJobId ? <Pencil size={22} /> : <PlusCircle size={22} />}
              {editingJobId ? "Edit Job Listing" : "Post a New Job"}
            </h2>

            <form
              className="job-form"
              onSubmit={editingJobId ? handleUpdateJob : handlePostJob}
            >
              <div className="form-grid">
                <input
                  name="title"
                  placeholder="Job Title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />

                <input
                  name="company"
                  placeholder="Company Name"
                  value={form.company}
                  onChange={handleChange}
                  required
                />

                <input
                  name="location"
                  placeholder="Job Location"
                  value={form.location}
                  onChange={handleChange}
                  required
                />

                <input
                  name="salary"
                  placeholder="Salary (optional)"
                  value={form.salary}
                  onChange={handleChange}
                />

                <select
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                </select>

                <input
                  name="skills"
                  placeholder="Skills (Java, React, MongoDB)"
                  value={form.skills}
                  onChange={handleChange}
                />
              </div>

              <textarea
                name="description"
                placeholder="Write a detailed job description..."
                value={form.description}
                onChange={handleChange}
                required
              />

              <div className="job-form-actions">
                <button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editingJobId
                      ? "Save Changes"
                      : "Publish Job"}
                  {editingJobId ? <Save size={17} /> : <PlusCircle size={17} />}
                </button>

                {editingJobId && (
                  <button
                    type="button"
                    className="cancel-edit-btn"
                    onClick={resetForm}
                  >
                    <X size={17} /> Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="dashboard-panel">
            <h2>
              <BriefcaseBusiness size={22} /> Your Job Listings
            </h2>

            {jobs.length === 0 ? (
              <p>You haven't posted any jobs yet.</p>
            ) : (
              <div className="jobs-grid">
                {jobs.map(job => (
                  <div className="job-card" key={job._id}>
                    <div className="company-icon">
                      <BriefcaseBusiness />
                    </div>

                    <span className="job-type">{job.jobType}</span>
                    <h3>{job.title}</h3>
                    <p className="company">{job.company}</p>

                    <p className="job-location">
                      <MapPin size={15} /> {job.location}
                    </p>

                    <div className="manage-job-actions">
                      <button onClick={() => startEditing(job)}>
                        <Pencil size={16} /> Edit
                      </button>

                      <button
                        className="delete-job-btn"
                        onClick={() => handleDeleteJob(job._id)}
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="dashboard-panel">
            <h2>
              <Users size={22} /> Applicant Management
            </h2>

            {applications.length === 0 ? (
              <p>No applications received yet.</p>
            ) : (
              <div className="applicant-list">
                {applications.map(application => (
                  <div className="applicant-card" key={application._id}>
                    <div>
                      <h3>{application.applicant?.name || "Applicant"}</h3>
                      <p>{application.applicant?.email}</p>
                      <p>Job: {application.job?.title || "Job unavailable"}</p>
                      <span className="job-type">{application.status}</span>
                    </div>

                    <div className="applicant-actions">
                      <button
                        disabled={application.status === "Accepted"}
                        onClick={() =>
                          updateStatus(application._id, "Accepted")
                        }
                      >
                        <CheckCircle2 size={16} /> Accept
                      </button>

                      <button
                        className="reject-btn"
                        disabled={application.status === "Rejected"}
                        onClick={() =>
                          updateStatus(application._id, "Rejected")
                        }
                      >
                        <XCircle size={16} /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <section className="dashboard-header">
        <div>
          <span className="hero-tag">JOB SEEKER WORKSPACE</span>
          <h1>Welcome, {user.name}!</h1>
          <p>
            Keep track of your career opportunities and applications.
          </p>
        </div>
      </section>

      <div className="dashboard-content">
        {message && <p className="notice">{message}</p>}

        <div className="stats-grid">
          <div className="stat-card stat-purple">
            <FileText size={25} />
            <p>Total Applications</p>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card stat-mint">
            <CheckCircle2 size={25} />
            <p>Accepted</p>
            <h2>
              {applications.filter(app => app.status === "Accepted").length}
            </h2>
          </div>

          <div className="stat-card stat-pink">
            <FileText size={25} />
            <p>Pending</p>
            <h2>
              {applications.filter(app => app.status === "Pending").length}
            </h2>
          </div>
        </div>

        <section className="dashboard-panel">
          <h2>Your Applications</h2>

          {applications.length === 0 ? (
            <p>
              You haven't applied for any jobs yet. Explore jobs to get started.
            </p>
          ) : (
            <div className="jobs-grid">
              {applications.map(application => (
                <div className="job-card" key={application._id}>
                  <h3>{application.job?.title || "Job unavailable"}</h3>
                  <p className="company">{application.job?.company}</p>
                  <p>{application.job?.location}</p>
                  <span className="job-type">{application.status}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;


