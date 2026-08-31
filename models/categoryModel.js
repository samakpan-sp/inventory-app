const pool = require("../db/pool");

async function getAllCategories() {
  const result = await pool.query(
    "SELECT * FROM categories ORDER BY name"
  );

  return result.rows;
}

async function getCategoryById(id) {
  const result = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );

  return result.rows[0];
}

async function getItemsByCategory(id) {
  const result = await pool.query(
    `SELECT
      items.id,
      items.name,
      items.description,
      items.price,
      items.quantity,
      items.image_url,
      categories.name AS category
    FROM items
    JOIN categories
      ON items.category_id = categories.id
    WHERE categories.id = $1
    ORDER BY items.name`,
    [id]
  );

  return result.rows;
}

async function createCategory(name, description) {
  const result = await pool.query(
    `INSERT INTO categories (name, description)
     VALUES ($1, $2)
     RETURNING *`,
    [name, description]
  );

  return result.rows[0];
}

async function updateCategory(id, name, description) {
  const result = await pool.query(
    `UPDATE categories
     SET name = $1, description = $2
     WHERE id = $3
     RETURNING *`,
    [name, description, id]
  );

  return result.rows[0];
}

async function countItemsInCategory(id) {
  const result = await pool.query(
    `SELECT COUNT(*) FROM items WHERE category_id = $1`,
    [id]
  );

  return parseInt(result.rows[0].count, 10);
}

async function deleteCategory(id) {
  const result = await pool.query(
    `DELETE FROM categories WHERE id = $1 RETURNING *`,
    [id]
  );

  return result.rows[0];
}
module.exports = {
  getAllCategories,
  getCategoryById,
  getItemsByCategory,
  createCategory,
  updateCategory,
  countItemsInCategory,
  deleteCategory,
};