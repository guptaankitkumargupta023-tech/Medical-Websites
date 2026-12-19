const express = require("express");
const router = express.Router();

const patientController = require("../controllers/patientController");

const {
    isPatientLoggedIn
} = require("../middleware/auth");

const {
    validateRegister,
    validateLogin
} = require("../middleware/validation");

// Register
router.post("/register", validateRegister, patientController.registerPatient);

// Login
router.post("/login", validateLogin, patientController.loginPatient);

// Dashboard
router.get("/dashboard", isPatientLoggedIn, patientController.patientDashboard);

// Get All Patients
router.get("/", patientController.getAllPatients);

// Update Patient
router.put("/update/:id", isPatientLoggedIn, patientController.updatePatient);

// Delete Patient
router.delete("/delete/:id", isPatientLoggedIn, patientController.deletePatient);

// Logout
router.get("/logout", isPatientLoggedIn, patientController.logoutPatient);

module.exports = router;