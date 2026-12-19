const Admin = require("../models/Admin");
const bcrypt = require("bcrypt");


// Admin Register

exports.registerAdmin = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        const adminExists = await Admin.findOne({ email });

        if (adminExists) {
            return res.status(400).json({
                message: "Admin already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = new Admin({
            name,
            email,
            password: hashedPassword
        });

        await admin.save();

        res.status(201).json({
            success: true,
            message: "Admin Registered Successfully",
            admin
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
}

// Admin Login

exports.loginAdmin = async (req, res) => {

    try {

        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(404).json({
                message: "Admin Not Found"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        req.session.admin = admin._id;

        res.status(200).json({
            success: true,
            message: "Login Successful"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Admin Dashboard

exports.dashboard = async (req, res) => {

    try {

        const admin = await Admin.findById(req.session.admin);

        res.status(200).json({
            success: true,
            admin
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Admin Logout

exports.logoutAdmin = (req, res) => {

    req.session.destroy(() => {

        res.status(200).json({
            success: true,
            message: "Logout Successful"
        });

    });

};