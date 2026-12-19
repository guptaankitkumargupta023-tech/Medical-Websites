const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointmentController");

const {
    validateAppointment
} = require("../middleware/validation");

// Book Appointment
router.post(
    "/book",
    validateAppointment,
    appointmentController.bookAppointment
);

// Get All Appointments
router.get("/", appointmentController.getAllAppointments);

// Get Appointment By ID
router.get("/:id", appointmentController.getAppointmentById);

// Update Appointment
router.put("/update/:id", appointmentController.updateAppointment);

// Delete Appointment
router.delete("/delete/:id", appointmentController.deleteAppointment);

module.exports = router;