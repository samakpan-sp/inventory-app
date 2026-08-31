const express = require("express");
const router = express.Router();

const itemController = require("../controllers/itemController");

router.get("/new", itemController.newItemForm);
router.post("/new", itemController.createItem);

router.get("/:id/edit", itemController.editItemForm);
router.post("/:id/edit", itemController.updateItem);

router.get("/:id/delete", itemController.deleteItemForm);
router.post("/:id/delete", itemController.deleteItem);

router.get("/:id", itemController.getItem);

module.exports = router;