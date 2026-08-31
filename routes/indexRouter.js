const express = require("express");

const categoryController = require("../controllers/categoryController");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

router.get("/", categoryController.getCategories);

router.get("/categories/new", requireAdmin, categoryController.newCategoryForm);
router.post("/categories/new", requireAdmin, categoryController.createCategory);

router.get("/categories/:id/edit", requireAdmin, categoryController.editCategoryForm);
router.post("/categories/:id/edit", requireAdmin, categoryController.updateCategory);

router.get("/categories/:id/delete", requireAdmin, categoryController.deleteCategoryForm);
router.post("/categories/:id/delete", requireAdmin, categoryController.deleteCategory);

router.get("/categories/:id", categoryController.getCategory);

module.exports = router;