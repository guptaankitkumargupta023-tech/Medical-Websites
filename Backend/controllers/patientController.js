const Patient = require("../models/Patient");
const bcrypt = require("bcrypt");

// ===============================
// Patient Registration
// ===============================
exports.registerPatient = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            age,
            gender,
            phone
        } = req.body;

        // Check required fields
        if (!name || !email || !password || !age || !gender || !phone) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check patient already exists
        const patientExists = await Patient.findOne({ email });

        if (patientExists) {
            return res.status(400).json({
                success: false,
                message: "Patient already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create patient
        const patient = await Patient.create({
            name,
            email,
            password: hashedPassword,
            age,
            gender,
            phone
        });

        res.status(201).json({
            success: true,
            message: "Patient Registered Successfully",
            patient: {
                id: patient._id,
                name: patient.name,
                email: patient.email,
                age: patient.age,
                gender: patient.gender,
                phone: patient.phone
            }
        });

    } catch (error) {
        console.error("Registration Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// Patient Login
// ===============================
exports.loginPatient = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const patient = await Patient.findOne({ email });

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Not Found"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            patient.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        // Session is used only if express-session is configured
        if (req.session) {
            req.session.patient = patient._id;
        }

        res.status(200).json({
            success: true,
            message: "Patient Login Successful",
            patient: {
                id: patient._id,
                name: patient.name,
                email: patient.email,
                age: patient.age,
                gender: patient.gender,
                phone: patient.phone
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// Patient Dashboard
// ===============================
exports.patientDashboard = async (req, res) => {
    try {
        if (!req.session || !req.session.patient) {
            return res.status(401).json({
                success: false,
                message: "Please Login First"
            });
        }

        const patient = await Patient.findById(
            req.session.patient
        ).select("-password");

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Not Found"
            });
        }

        res.status(200).json({
            success: true,
            patient
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// Get All Patients
// ===============================
exports.getAllPatients = async (req, res) => {
    try {
        const patients = await Patient.find()
            .select("-password");

        res.status(200).json({
            success: true,
            count: patients.length,
            patients
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// Update Patient
// ===============================
exports.updatePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Patient Updated Successfully",
            patient
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// Delete Patient
// ===============================
exports.deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(
            req.params.id
        );

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Patient Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// Patient Logout
// ===============================
exports.logoutPatient = (req, res) => {
    if (!req.session) {
        return res.status(200).json({
            success: true,
            message: "Patient Logout Successfully"
        });
    }

    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Logout Failed"
            });
        }

        res.status(200).json({
            success: true,
            message: "Patient Logout Successfully"
        });
    });
};