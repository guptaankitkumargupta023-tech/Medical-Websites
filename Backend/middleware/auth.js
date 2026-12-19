// Admin Authentication
exports.isAdminLoggedIn = (req, res, next) => {

    if (!req.session.admin) {
        return res.status(401).json({
            success: false,
            message: "Please Login as Admin"
        });
    }

    next();

};


// Doctor Authentication


exports.isDoctorLoggedIn = (req, res, next) => {

    if (!req.session.doctor) {
        return res.status(401).json({
            success: false,
            message: "Please Login as Doctor"
        });
    }

    next();

};


// Patient Authentication


exports.isPatientLoggedIn = (req, res, next) => {

    if (!req.session.patient) {
        return res.status(401).json({
            success: false,
            message: "Please Login as Patient"
        });
    }

    next();

};