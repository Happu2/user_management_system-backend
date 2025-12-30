import pool from "../db.js";

export const listUsers = async (req, res) => {
  const page = Number(req.query.page || 1);
  const users = await pool.query(
    "SELECT id,email,full_name,role,status FROM users LIMIT 10 OFFSET $1",
    [(page - 1) * 10]
  );
  res.json(users.rows);
};

export const toggleStatus = async (req, res) => {
  await pool.query(
    "UPDATE users SET status = CASE WHEN status='active' THEN 'inactive' ELSE 'active' END WHERE id=$1",
    [req.params.id]
  );
  res.json({ message: "Status updated" });
};
