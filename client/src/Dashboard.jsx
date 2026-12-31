
import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api';

const colors = {
  healthy: 'green',
  waiting: 'orange',
  missed: 'red',
};

export default function Dashboard({ token, logout }) {
  const [jobs, setJobs] = useState([]);
  const [name, setName] = useState('');
  const [minutes, setMinutes] = useState(1);
  const [error, setError] = useState('');

  // Send requests to the backend
  const request = async (path, options = {}) => {
    const res = await fetch(`${API}/jobs${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 401) {
      logout();
      throw new Error('Session expired. Please log in again.');
    }

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  };

  // Load jobs from MongoDB
  const load = async () => {
    try {
      setJobs(await request(''));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  // Automatically refresh every 5 seconds
  useEffect(() => {
    load();

    const timer = setInterval(load, 5000);

    return () => clearInterval(timer);
  }, []);

  // Create a new job
  const addJob = async (e) => {
    e.preventDefault();

    try {
      await request('', {
        method: 'POST',
        body: JSON.stringify({
          name,
          intervalMinutes: Number(minutes),
        }),
      });

      setName('');
      setMinutes(1);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete a job
  const removeJob = async (id) => {
    if (!window.confirm('Delete this job?')) return;

    try {
      await request(`/${id}`, { method: 'DELETE' });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  // Calculate job statistics
  const totalJobs = jobs.length;
  const healthyJobs = jobs.filter((job) => job.status === 'healthy').length;
  const waitingJobs = jobs.filter((job) => job.status === 'waiting').length;
  const missedJobs = jobs.filter((job) => job.status === 'missed').length;

  return (
    <main className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>SilentFail</h1>
          <p>Scheduled Job Monitoring Dashboard</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Log out
        </button>
      </header>

      <section className="stats">

        <div className="stat-card">
          <h3>Total Jobs</h3>
          <p>{totalJobs}</p>
        </div>

        <div className="stat-card">
          <h3>Healthy</h3>
          <p style={{ color: 'green' }}>{healthyJobs}</p>
        </div>

        <div className="stat-card">
          <h3>Waiting</h3>
          <p style={{ color: 'orange' }}>{waitingJobs}</p>
        </div>

        <div className="stat-card">
          <h3>Missed</h3>
          <p style={{ color: 'red' }}>{missedJobs}</p>
        </div>

      </section>

      <section className="add-job-section">
        <h2>Add a New Job</h2>

        <form onSubmit={addJob}>
          <input
            placeholder="Enter job name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Every (minutes)</label>

          <input
            type="number"
            min="1"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            required
          />

          <button type="submit">Add Job</button>
        </form>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="jobs-section">
        <h2>Monitored Jobs</h2>

        {jobs.length === 0 && <p>No jobs yet. Add your first job!</p>}

        {jobs.map((job) => (
          <div className="job-card" key={job._id}>

            <div className="job-info">
              <h3>{job.name}</h3>

              <p>
                Status:
                <span style={{ color: colors[job.status] }}>
                  {' '}{job.status.toUpperCase()}
                </span>
              </p>

              <p>Check-in interval: {job.intervalMinutes} minute(s)</p>

              <p>
                Last check-in: {
                  job.lastPingAt
                    ? new Date(job.lastPingAt).toLocaleString()
                    : 'Never'
                }
              </p>
            </div>

            <div className="job-actions">
              <a
                href={`${API}/jobs/ping/${job.key}`}
                target="_blank"
                rel="noreferrer"
              >
                Check in
              </a>

              <button onClick={() => removeJob(job._id)}>
                Delete
              </button>
            </div>

          </div>
        ))}
      </section>

    </main>
  );
}
