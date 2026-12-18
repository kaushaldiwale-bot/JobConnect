
import { useEffect, useState } from "react";
import api from "../services/api";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await api.get("/applications/my");
        setApplications(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return <div className="page-container">Loading applications...</div>;
  }

  return (
    <div className="page-container">
      <h1>My Applications</h1>
      <p>Track the status of your job applications.</p>

      {error && <p className="notice">{error}</p>}

      {applications.length === 0 ? (
        <p>You haven't applied for any jobs yet.</p>
      ) : (
        <div className="jobs-grid">
          {applications.map((application) => (
            <div className="job-card" key={application._id}>
              <h3>{application.job?.title || "Job unavailable"}</h3>
              <p>{application.job?.company || "Company unavailable"}</p>
              <p>{application.job?.location || "Location unavailable"}</p>
              <p>
                Application Status: <strong>{application.status}</strong>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyApplications;
