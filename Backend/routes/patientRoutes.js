const express = require("express");
const router = express.Router();

const {
    registerPatient,
    loginPatient,
    patientDashboard,
    getAllPatients,
    updatePatient,
    deletePatient,
    logoutPatient
} = require("../controllers/patientController");

// Register
router.post("/register", registerPatient);

// Login
router.post("/login", loginPatient);

// Dashboard
router.get("/dashboard", patientDashboard);

// Get all patients
router.get("/", getAllPatients);

// Update
router.put("/:id", updatePatient);

// Delete
router.delete("/:id", deletePatient);

// Logout
router.post("/logout", logoutPatient);

module.exports = router;