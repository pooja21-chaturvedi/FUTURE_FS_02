require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const app = express();
app.set('trust proxy', 1);
app.use(helmet(), cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '20kb' }), cookieParser());
app.use('/api', require('./routes'));

app.use((req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === '23503') return res.status(404).json({ error: 'Lead not found' });
  if (err.code === '22P02') return res.status(400).json({ error: 'Invalid id or value' });
  res.status(err.status || 500).json({ error: err.status ? 'Bad request' : 'Server error' });
});

app.listen(process.env.PORT || 5001, err => { if (err) throw err; console.log("API running"); });
