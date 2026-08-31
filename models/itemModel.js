const pool = require("../db/pool");

async function getItemById(id) {
  const result = await pool.query(
    `SELECT
      items.id,
      items.name,
      items.description,
      items.price,
      items.quantity,
      items.image_url,
      categories.id AS category_id,
      categories.name AS category
    FROM items
    JOIN categories
      ON items.category_id = categories.id
    WHERE items.id = $1`,
    [id]
  );

  return result.rows[0];
}

async function createItem(name, description, price, quantity, imageUrl, categoryId) {
  const result = await pool.query(
    `INSERT INTO items (name, description, price, quantity, image_url, category_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [name, description, price, quantity, imageUrl, categoryId]
  );

  return result.rows[0];
}

async function updateItem(id, name, description, price, quantity, imageUrl, categoryId) {
  const result = await pool.query(
    `UPDATE items
     SET name = $1, description = $2, price = $3, quantity = $4, image_url = $5, category_id = $6
     WHERE id = $7
     RETURNING *`,
    [name, description, price, quantity, imageUrl, categoryId, id]
  );

  return result.rows[0];
}

async function deleteItem(id) {
  const result = await pool.query(
    `DELETE FROM items WHERE id = $1 RETURNING *`,
    [id]
  );

  return result.rows[0];
}

module.exports = {
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};