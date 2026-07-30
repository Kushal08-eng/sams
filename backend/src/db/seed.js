require('dotenv').config();
const { pool, query } = require('../config/db');
const { hashPassword } = require('../utils/password');

async function seed() {
  const password = await hashPassword('Password123!');

  const dept = await query(
    `INSERT INTO departments (name, code) VALUES ('Computer Science', 'CS')
     ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name RETURNING id`
  );
  const deptId = dept.rows[0].id;

  const cls = await query(
    `INSERT INTO classes (department_id, name, section) VALUES ($1, 'CS Year 2', 'A')
     RETURNING id`,
    [deptId]
  );
  const classId = cls.rows[0].id;

  const subject = await query(
    `INSERT INTO subjects (class_id, name, code) VALUES ($1, 'Data Structures', 'CS201')
     ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name RETURNING id`,
    [classId]
  );
  const subjectId = subject.rows[0].id;

  const admin = await upsertUser('admin@sams.io', password, 'Sam', 'Admin', 'ADMIN');
  const teacher = await upsertUser('teacher1@sams.io', password, 'Tara', 'Teacher', 'TEACHER');
  const students = [];
  for (let i = 1; i <= 3; i++) {
    students.push(await upsertUser(`student${i}@sams.io`, password, `Student${i}`, 'Learner', 'STUDENT'));
  }

  for (const s of students) {
    await query(
      `INSERT INTO class_enrollments (user_id, class_id) VALUES ($1,$2)
       ON CONFLICT (user_id, class_id) DO NOTHING`,
      [s.id, classId]
    );
  }

  console.log('Seed complete:');
  console.log('  Admin:   admin@sams.io   / Password123!');
  console.log('  Teacher: teacher1@sams.io / Password123!');
  console.log('  Students: student1-3@sams.io / Password123!');
  console.log(`  Department: CS (${deptId}), Class: CS Year 2 - A (${classId}), Subject: CS201 (${subjectId})`);

  await pool.end();
}

async function upsertUser(email, password, firstName, lastName, role) {
  const result = await query(
    `INSERT INTO users (email, password, first_name, last_name, role)
     VALUES ($1,$2,$3,$4,$5)
     ON CONFLICT (email) DO UPDATE SET first_name = EXCLUDED.first_name
     RETURNING id, email, role`,
    [email, password, firstName, lastName, role]
  );
  return result.rows[0];
}

if (require.main === module) {
  seed().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { seed };
