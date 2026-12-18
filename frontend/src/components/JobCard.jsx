
function JobCard({ job, onApply }) {
  return (
    <div className="job-card">
      <div className="job-card-top">
        <div>
          <h3>{job.title}</h3>
          <p className="company">{job.company}</p>
        </div>
        <span className="job-type">{job.jobType}</span>
      </div>

      <p className="job-location">📍 {job.location}</p>

      <p className="job-description">{job.description}</p>

      {job.salary && <p className="salary">Salary: {job.salary}</p>}

      {job.skills?.length > 0 && (
        <div className="skills">
          {job.skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>
      )}

      <button onClick={() => onApply(job._id)}>
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;
