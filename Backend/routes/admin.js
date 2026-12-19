const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const {
    isAdminLoggedIn
} = require("../middleware/auth");

const {
    validateRegister,
    validateLogin
} = require("../middleware/validation");

// Register
router.post("/register", validateRegister, adminController.registerAdmin);

// Login
router.post("/login", validateLogin, adminController.loginAdmin);

// Dashboard
router.get("/dashboard", isAdminLoggedIn, adminController.dashboard);

// Logout
router.get("/logout", isAdminLoggedIn, adminController.logoutAdmin);

module.exports = router;