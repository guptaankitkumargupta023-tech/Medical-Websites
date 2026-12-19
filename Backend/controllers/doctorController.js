const Doctor = require("../models/Doctor");
const bcrypt = require("bcrypt");


// Doctor Registration

exports.registerDoctor = async (req, res) => {
    try {

        const { name, email, password, specialization, phone } = req.body;

        const doctorExists = await Doctor.findOne({ email });

        if (doctorExists) {
            return res.status(400).json({
                success: false,
                message: "Doctor already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const doctor = new Doctor({
            name,
            email,
            password: hashedPassword,
            specialization,
            phone
        });

        await doctor.save();

        res.status(201).json({
            success: true,
            message: "Doctor Registered Successfully",
            doctor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Doctor Login

exports.loginDoctor = async (req, res) => {

    try {

        const { email, password } = req.body;

        const doctor = await Doctor.findOne({ email });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor Not Found"
            });
        }

        const isMatch = await bcrypt.compare(password, doctor.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        req.session.doctor = doctor._id;

        res.status(200).json({
            success: true,
            message: "Doctor Login Successful",
            doctor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Doctor Dashboard

exports.doctorDashboard = async (req, res) => {

    try {

        const doctor = await Doctor.findById(req.session.doctor);

        res.status(200).json({
            success: true,
            doctor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Get All Doctors

exports.getAllDoctors = async (req, res) => {

    try {

        const doctors = await Doctor.find();

        res.status(200).json({
            success: true,
            count: doctors.length,
            doctors
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Update Doctor

exports.updateDoctor = async (req, res) => {

    try {

        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Doctor Updated Successfully",
            doctor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Delete Doctor

exports.deleteDoctor = async (req, res) => {

    try {

        await Doctor.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Doctor Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// Doctor Logout

exports.logoutDoctor = (req, res) => {

    req.session.destroy(() => {

        res.status(200).json({
            success: true,
            message: "Doctor Logout Successfully"
        });

    });

};