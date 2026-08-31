const itemModel = require("../models/itemModel");
const categoryModel = require("../models/categoryModel");

async function getItem(req, res) {
  try {
    const itemId = req.params.id;

    const item = await itemModel.getItemById(itemId);

    if (!item) {
      return res.status(404).send("Item not found");
    }

    res.render("item", {
      title: item.name,
      item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load item");
  }
}

async function newItemForm(req, res) {
  try {
    const categories = await categoryModel.getAllCategories();

    res.render("itemForm", {
      title: "New Item",
      item: {},
      categories,
      action: "/items/new",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load form");
  }
}

async function createItem(req, res) {
  try {
    const { name, description, price, quantity, image_url, category_id } = req.body;

    if (!name || !category_id) {
      return res.status(400).send("Name and category are required");
    }

    const item = await itemModel.createItem(
      name,
      description,
      price,
      quantity,
      image_url,
      category_id
    );

    res.redirect(`/items/${item.id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to create item");
  }
}

async function editItemForm(req, res) {
  try {
    const itemId = req.params.id;

    const item = await itemModel.getItemById(itemId);

    if (!item) {
      return res.status(404).send("Item not found");
    }

    const categories = await categoryModel.getAllCategories();

    res.render("itemForm", {
      title: "Edit Item",
      item,
      categories,
      action: `/items/${itemId}/edit`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load edit form");
  }
}

async function updateItem(req, res) {
  try {
    const itemId = req.params.id;
    const { name, description, price, quantity, image_url, category_id } = req.body;

    if (!name || !category_id) {
      return res.status(400).send("Name and category are required");
    }

    const item = await itemModel.updateItem(
      itemId,
      name,
      description,
      price,
      quantity,
      image_url,
      category_id
    );

    if (!item) {
      return res.status(404).send("Item not found");
    }

    res.redirect(`/items/${item.id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to update item");
  }
}

async function deleteItemForm(req, res) {
  try {
    const itemId = req.params.id;

    const item = await itemModel.getItemById(itemId);

    if (!item) {
      return res.status(404).send("Item not found");
    }

    res.render("itemDelete", {
      title: `Delete ${item.name}`,
      item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load delete confirmation");
  }
}

async function deleteItem(req, res) {
  try {
    const itemId = req.params.id;

    const item = await itemModel.deleteItem(itemId);

    if (!item) {
      return res.status(404).send("Item not found");
    }

    res.redirect(`/categories/${item.category_id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to delete item");
  }
}

module.exports = {
  getItem,
  newItemForm,
  createItem,
  editItemForm,
  updateItem,
  deleteItemForm,
  deleteItem,
};