// Register Validation
exports.validateRegister = (req, res, next) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Name, Email and Password are required"
        });
    }

    next();

};

// Login Validation

exports.validateLogin = (req, res, next) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password are required"
        });
    }

    next();

};


// Appointment Validation


exports.validateAppointment = (req, res, next) => {

    const {
        patient,
        doctor,
        appointmentDate,
        appointmentTime,
        disease
    } = req.body;

    if (
        !patient ||
        !doctor ||
        !appointmentDate ||
        !appointmentTime ||
        !disease
    ) {

        return res.status(400).json({
            success: false,
            message: "All Appointment Fields are Required"
        });

    }

    next();

};