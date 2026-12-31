const router = require('express').Router();
const mongoose = require('mongoose');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// works out whether a job is waiting, healthy or missed
const getStatus = (job) => {
  const since = job.lastPingAt || job.createdAt;
  if (Date.now() - since > job.intervalMinutes * 60000) return 'missed';
  return job.lastPingAt ? 'healthy' : 'waiting';
};

// check-in URL: no login, because the secret key identifies the job
router.get('/ping/:key', async (req, res) => {
  const now = new Date();
  const job = await Job.findOneAndUpdate(
    { key: req.params.key },
    { lastPingAt: now, $push: { pings: { $each: [now], $slice: -20 } } }
  );
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json({ message: 'Check-in received' });
});

router.use(auth); // everything below needs login

router.get('/', async (req, res) => {
  const jobs = await Job.find({ owner: req.userId });
  res.json(jobs.map((job) => ({ ...job.toObject(), status: getStatus(job) })));
});

router.post('/', async (req, res) => {
  const { name, intervalMinutes } = req.body || {};
  if (typeof name !== 'string' || !name.trim() ||
      !Number.isInteger(intervalMinutes) || intervalMinutes < 1) {
    return res.status(400).json({ message: 'Enter a name and whole minutes (1 or more)' });
  }
  const job = await Job.create({ owner: req.userId, name, intervalMinutes });
  res.status(201).json(job);
});

router.delete('/:id', async (req, res) => {
  const job = mongoose.isValidObjectId(req.params.id) &&
    await Job.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json({ message: 'Job deleted' });
});

module.exports = router;