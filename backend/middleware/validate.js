const STATUSES = ['New', 'Contacted', 'Converted'];
const text = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;

exports.lead = (req, res, next) => {
  const { name, email, phone, source, status, message } = req.body || {};
  const optional = (v, max) => v == null || v === '' || text(v, max);
  if (!text(name, 100)) return res.status(400).json({ error: 'Name is required' });
  if (!text(email, 150) || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Valid email is required' });
  if (!optional(phone, 20) || !optional(source, 50) || !optional(message, 2000)) return res.status(400).json({ error: 'Invalid field' });
  if (status && !STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });
  next();
};
