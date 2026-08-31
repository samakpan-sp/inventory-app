const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

router.get("/admin/login", authController.loginForm);
router.post("/admin/login", authController.login);
router.post("/admin/logout", authController.logout);

module.exports = router;