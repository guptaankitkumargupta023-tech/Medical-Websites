const express = require("express");
const router = express.Router();

const doctorController = require("../controllers/doctorController");

const {
    isDoctorLoggedIn
} = require("../middleware/auth");

const {
    validateRegister,
    validateLogin
} = require("../middleware/validation");

// Register
router.post("/register", validateRegister, doctorController.registerDoctor);

// Login
router.post("/login", validateLogin, doctorController.loginDoctor);

// Dashboard
router.get("/dashboard", isDoctorLoggedIn, doctorController.doctorDashboard);

// Get All Doctors
router.get("/", doctorController.getAllDoctors);

// Update Doctor
router.put("/update/:id", isDoctorLoggedIn, doctorController.updateDoctor);

// Delete Doctor
router.delete("/delete/:id", isDoctorLoggedIn, doctorController.deleteDoctor);

// Logout
router.get("/logout", isDoctorLoggedIn, doctorController.logoutDoctor);

module.exports = router;