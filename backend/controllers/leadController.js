const db = require('../config/db');

const values = b => [b.name.trim(), b.email.trim().toLowerCase(), b.phone || null, b.source || 'Website', b.status || 'New', b.message || null];
const notFound = res => res.status(404).json({ error: 'Lead not found' });

exports.list = async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = 10;
  const params = [`%${req.query.search || ''}%`, req.query.status || ''];
  const where = `WHERE (name ILIKE $1 OR email ILIKE $1) AND ($2 = '' OR status = $2)`;
  const total = await db.query(`SELECT COUNT(*)::int AS n FROM leads ${where}`, params);
  const { rows } = await db.query(`SELECT * FROM leads ${where} ORDER BY created_at DESC, id DESC LIMIT $3 OFFSET $4`, [...params, limit, (page - 1) * limit]);
  res.json({ leads: rows, total: total.rows[0].n, page, pages: Math.ceil(total.rows[0].n / limit) });
};
exports.stats = async (req, res) => {
  const status = await db.query('SELECT status, COUNT(*)::int AS count FROM leads GROUP BY status');
  const source = await db.query('SELECT source, COUNT(*)::int AS count FROM leads GROUP BY source');
  res.json({ total: status.rows.reduce((s, r) => s + r.count, 0), byStatus: status.rows, bySource: source.rows });
};
exports.create = async (req, res) => {
  const { rows } = await db.query('INSERT INTO leads (name,email,phone,source,status,message) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *', values(req.body));
  res.status(201).json(rows[0]);
};
exports.enquiry = async (req, res) => {
  req.body = { ...req.body, status: 'New', source: 'Website' };
  await db.query('INSERT INTO leads (name,email,phone,source,status,message) VALUES ($1,$2,$3,$4,$5,$6)', values(req.body));
  res.status(201).json({ message: 'Enquiry received' });
};
exports.get = async (req, res) => {
  const { rows } = await db.query('SELECT * FROM leads WHERE id=$1', [req.params.id]);
  rows[0] ? res.json(rows[0]) : notFound(res);
};
exports.update = async (req, res) => {
  const { rows } = await db.query('UPDATE leads SET name=$1,email=$2,phone=$3,source=$4,status=$5,message=$6 WHERE id=$7 RETURNING *', [...values(req.body), req.params.id]);
  rows[0] ? res.json(rows[0]) : notFound(res);
};
exports.remove = async (req, res) => {
  const { rowCount } = await db.query('DELETE FROM leads WHERE id=$1', [req.params.id]);
  rowCount ? res.json({ message: 'Deleted' }) : notFound(res);
};
exports.addNote = async (req, res) => {
  const { note, follow_up_date } = req.body || {};
  if (typeof note !== 'string' || !note.trim()) return res.status(400).json({ error: 'Note is required' });
  if (follow_up_date && isNaN(Date.parse(follow_up_date))) return res.status(400).json({ error: 'Invalid date' });
  const { rows } = await db.query('INSERT INTO notes (lead_id,note,follow_up_date) VALUES ($1,$2,$3) RETURNING *', [req.params.id, note.trim(), follow_up_date || null]);
  res.status(201).json(rows[0]);
};
exports.getNotes = async (req, res) => {
  const { rows } = await db.query('SELECT * FROM notes WHERE lead_id=$1 ORDER BY created_at DESC', [req.params.id]);
  res.json(rows);
};
