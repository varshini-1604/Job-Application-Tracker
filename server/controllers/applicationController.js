const Application = require('../models/Application');
const { STATUSES } = require('../models/Application');

// Wraps async handlers so any thrown error goes to the error middleware
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Only allow known fields (prevents users from setting arbitrary fields)
const ALLOWED_FIELDS = ['company', 'role', 'status', 'appliedDate', 'location', 'jobLink', 'notes'];
const pickAllowed = (body) =>
  ALLOWED_FIELDS.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/applications?status=Interview&q=google
const getApplications = asyncHandler(async (req, res) => {
  const { status, q } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (q) {
    const regex = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ company: regex }, { role: regex }];
  }

  const applications = await Application.find(filter).sort({ createdAt: -1 });
  res.json(applications);
});

// GET /api/applications/stats
const getStats = asyncHandler(async (req, res) => {
  const rows = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);

  const stats = STATUSES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {});
  rows.forEach((row) => {
    stats[row._id] = row.count;
  });
  stats.total = rows.reduce((sum, row) => sum + row.count, 0);

  res.json(stats);
});

// GET /api/applications/:id
const getApplicationById = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }
  res.json(application);
});

// POST /api/applications
const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create(pickAllowed(req.body));
  res.status(201).json(application);
});

// PUT /api/applications/:id
const updateApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(req.params.id, pickAllowed(req.body), {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }
  res.json(application);
});

// DELETE /api/applications/:id
const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }
  res.json({ message: 'Application deleted' });
});

module.exports = {
  getApplications,
  getStats,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};