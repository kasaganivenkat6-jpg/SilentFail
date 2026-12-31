const API = 'http://localhost:5000/api';

// sends a request and returns the reply
const call = async (path, options = {}) => {
  const res = await fetch(API + path, options);
  return res.json();
};

async function run() {
  const headers = { 'Content-Type': 'application/json' };

  // 1. log in and keep the token
  const { token } = await call('/auth/login', {
    method: 'POST', headers,
    body: JSON.stringify({ email: 'test@example.com', password: 'test1234' }),
  });
  headers.Authorization = `Bearer ${token}`;

  // 2. create a job that must check in every minute
  const job = await call('/jobs', {
    method: 'POST', headers,
    body: JSON.stringify({ name: 'Nightly backup', intervalMinutes: 1 }),
  });
  const showStatus = async () => {
    const jobs = await call('/jobs', { headers });
    console.log(jobs.find((j) => j._id === job._id).status);
  };

  await showStatus();                    // expect: waiting
  await call(`/jobs/ping/${job.key}`);   // the job checks in
  await showStatus();                    // expect: healthy

  console.log('Waiting 65 seconds...');
  await new Promise((done) => setTimeout(done, 65000));
  await showStatus();                    // expect: missed
}

run();