const fs = require('fs');
const path = require('path');
const { pool } = require('../config/db');

async function runSchema() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(sql);
  console.log('Schema applied successfully.');
  await pool.end();
}

if (require.main === module) {
  runSchema().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { runSchema };
