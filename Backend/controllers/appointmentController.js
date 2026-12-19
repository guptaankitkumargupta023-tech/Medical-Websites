const Appointment = require("../models/Appointment");


// Book Appointment

exports.bookAppointment = async (req, res) => {

    try {

        const {
            patient,
            doctor,
            appointmentDate,
            appointmentTime,
            disease
        } = req.body;

        const appointment = new Appointment({
            patient,
            doctor,
            appointmentDate,
            appointmentTime,
            disease
        });

        await appointment.save();

        res.status(201).json({
            success: true,
            message: "Appointment Booked Successfully",
            appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get All Appointments

exports.getAllAppointments = async (req, res) => {

    try {

        const appointments = await Appointment.find()
            .populate("patient")
            .populate("doctor");

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Get Appointment By ID

exports.getAppointmentById = async (req, res) => {

    try {

        const appointment = await Appointment.findById(req.params.id)
            .populate("patient")
            .populate("doctor");

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment Not Found"
            });
        }

        res.status(200).json({
            success: true,
            appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Update Appointment

exports.updateAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Appointment Updated Successfully",
            appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Delete Appointment

exports.deleteAppointment = async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndDelete(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Appointment Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};