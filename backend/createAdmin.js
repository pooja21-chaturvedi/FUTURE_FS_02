require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./config/db');

(async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await db.query(
    'INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) ON CONFLICT (email) DO UPDATE SET password_hash=EXCLUDED.password_hash',
    [ADMIN_NAME, ADMIN_EMAIL.toLowerCase(), hash]
  );
  console.log('Admin ready');
  await db.end();
})();
