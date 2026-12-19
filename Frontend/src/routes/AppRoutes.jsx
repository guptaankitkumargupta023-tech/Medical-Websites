import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Doctors from "../pages/Doctors";
import PatientLogin from "../pages/PatientLogin";
import PatientRegister from "../pages/PatientRegister";
import DoctorLogin from "../pages/DoctorsLogin";
import AdminLogin from "../pages/AdminLogin";
import Appointment from "../pages/Appointment";
import PatientDashboard from "../pages/PatientDashboard";
import DoctorDashboard from "../pages/DoctorDashboard";
import AdminDashboard from "../pages/AdminDashboard";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/doctors" element={<Doctors />} />

        <Route path="/patient-login" element={<PatientLogin />} />

        <Route path="/patient-register" element={<PatientRegister />} />

        <Route path="/doctor-login" element={<DoctorLogin />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/appointment" element={<Appointment />} />

        <Route path="/patient-dashboard" element={<PatientDashboard />} />

        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />

      </Routes>

    </BrowserRouter>

  );

}

export default AppRoutes;