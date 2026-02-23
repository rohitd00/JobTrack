const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db/sqlite');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

// Helper to map snake_case DB row to camelCase object
function mapApp(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    companyName: row.company_name,
    position: row.position,
    status: row.status,
    dateApplied: row.date_applied,
    location: row.location,
    salary: row.salary,
    jobUrl: row.job_url,
    contactName: row.contact_name,
    contactEmail: row.contact_email,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// GET /api/applications
router.get('/', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT * FROM applications WHERE user_id = ?
      ORDER BY created_at DESC
    `).all(req.user.id);
    res.json(rows.map(mapApp));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// GET /api/applications/stats/summary
router.get('/stats/summary', (req, res) => {
  try {
    const rows = db.prepare('SELECT status FROM applications WHERE user_id = ?').all(req.user.id);
    const total = rows.length;

    const byStatus = rows.reduce((acc, row) => {
      acc[row.status] = (acc[row.status] || 0) + 1;
      return acc;
    }, {});

    const responded = rows.filter((r) => r.status !== 'Applied').length;
    const interviewed = rows.filter((r) =>
      ['Interview', 'Technical', 'Final Round', 'Offer', 'Accepted'].includes(r.status)
    ).length;
    const offers = rows.filter((r) => ['Offer', 'Accepted'].includes(r.status)).length;

    res.json({
      total,
      byStatus,
      responseRate: total > 0 ? Math.round((responded / total) * 100) : 0,
      interviewRate: total > 0 ? Math.round((interviewed / total) * 100) : 0,
      offerRate: total > 0 ? Math.round((offers / total) * 100) : 0,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// GET /api/applications/:id
router.get('/:id', (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM applications WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!row) return res.status(404).json({ error: 'Application not found' });
    res.json(mapApp(row));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch application' });
  }
});

// POST /api/applications
router.post('/', (req, res) => {
  try {
    const now = new Date().toISOString();
    const id = uuidv4();

    db.prepare(`
      INSERT INTO applications
        (id, user_id, company_name, position, status, date_applied, location, salary, job_url, contact_name, contact_email, notes, created_at, updated_at)
      VALUES
        (@id, @userId, @companyName, @position, @status, @dateApplied, @location, @salary, @jobUrl, @contactName, @contactEmail, @notes, @now, @now)
    `).run({
      id,
      userId: req.user.id,
      companyName: req.body.companyName,
      position: req.body.position,
      status: req.body.status || 'Applied',
      dateApplied: req.body.dateApplied || null,
      location: req.body.location || '',
      salary: req.body.salary || '',
      jobUrl: req.body.jobUrl || '',
      contactName: req.body.contactName || '',
      contactEmail: req.body.contactEmail || '',
      notes: req.body.notes || '',
      now,
    });

    const newApp = db.prepare('SELECT * FROM applications WHERE id = ?').get(id);
    res.status(201).json(mapApp(newApp));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create application' });
  }
});

// PUT /api/applications/:id
router.put('/:id', (req, res) => {
  try {
    const existing = db.prepare('SELECT * FROM applications WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!existing) return res.status(404).json({ error: 'Application not found' });

    const now = new Date().toISOString();
    const b = req.body;

    db.prepare(`
      UPDATE applications SET
        company_name = @companyName,
        position = @position,
        status = @status,
        date_applied = @dateApplied,
        location = @location,
        salary = @salary,
        job_url = @jobUrl,
        contact_name = @contactName,
        contact_email = @contactEmail,
        notes = @notes,
        updated_at = @now
      WHERE id = @id AND user_id = @userId
    `).run({
      id: req.params.id,
      userId: req.user.id,
      companyName: b.companyName ?? existing.company_name,
      position: b.position ?? existing.position,
      status: b.status ?? existing.status,
      dateApplied: b.dateApplied ?? existing.date_applied,
      location: b.location ?? existing.location,
      salary: b.salary ?? existing.salary,
      jobUrl: b.jobUrl ?? existing.job_url,
      contactName: b.contactName ?? existing.contact_name,
      contactEmail: b.contactEmail ?? existing.contact_email,
      notes: b.notes ?? existing.notes,
      now,
    });

    const updated = db.prepare('SELECT * FROM applications WHERE id = ?').get(req.params.id);
    res.json(mapApp(updated));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

// DELETE /api/applications/:id
router.delete('/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM applications WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Application not found' });
    res.json({ message: 'Application deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete application' });
  }
});

module.exports = router;
