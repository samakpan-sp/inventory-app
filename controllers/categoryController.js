const categoryModel = require("../models/categoryModel");

async function getCategories(req, res) {
  try {
    const categories = await categoryModel.getAllCategories();

    res.render("index", {
      title: "Inventory App",
      categories,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load categories");
  }
}

async function getCategory(req, res) {
  try {
    const categoryId = req.params.id;

    const category = await categoryModel.getCategoryById(categoryId);

    if (!category) {
      return res.status(404).send("Category not found");
    }

    const items = await categoryModel.getItemsByCategory(categoryId);

    res.render("category", {
      title: category.name,
      category,
      items,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load category");
  }
}

function newCategoryForm(req, res) {
  res.render("categoryForm", {
    title: "New Category",
    category: {},
    action: "/categories/new",
  });
}

async function createCategory(req, res) {
  try {
    const { name, description } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).send("Category name is required");
    }

    const category = await categoryModel.createCategory(name, description);

    res.redirect(`/categories/${category.id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to create category");
  }
}

async function editCategoryForm(req, res) {
  try {
    const categoryId = req.params.id;

    const category = await categoryModel.getCategoryById(categoryId);

    if (!category) {
      return res.status(404).send("Category not found");
    }

    res.render("categoryForm", {
      title: "Edit Category",
      category,
      action: `/categories/${categoryId}/edit`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load edit form");
  }
}

async function updateCategory(req, res) {
  try {
    const categoryId = req.params.id;
    const { name, description } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).send("Category name is required");
    }

    const category = await categoryModel.updateCategory(categoryId, name, description);

    if (!category) {
      return res.status(404).send("Category not found");
    }

    res.redirect(`/categories/${category.id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to update category");
  }
}

async function deleteCategoryForm(req, res) {
  try {
    const categoryId = req.params.id;

    const category = await categoryModel.getCategoryById(categoryId);

    if (!category) {
      return res.status(404).send("Category not found");
    }

    const itemCount = await categoryModel.countItemsInCategory(categoryId);

    res.render("categoryDelete", {
      title: `Delete ${category.name}`,
      category,
      itemCount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to load delete confirmation");
  }
}

async function deleteCategory(req, res) {
  try {
    const categoryId = req.params.id;

    const itemCount = await categoryModel.countItemsInCategory(categoryId);

    if (itemCount > 0) {
      return res.status(400).send(
        "Cannot delete category: it still has items assigned to it. Remove or reassign those items first."
      );
    }

    const category = await categoryModel.deleteCategory(categoryId);

    if (!category) {
      return res.status(404).send("Category not found");
    }

    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Unable to delete category");
  }
}
module.exports = {
  getCategories,
  getCategory,
  newCategoryForm,
  createCategory,
  updateCategory,
  editCategoryForm,
  deleteCategoryForm,
  deleteCategory,
};