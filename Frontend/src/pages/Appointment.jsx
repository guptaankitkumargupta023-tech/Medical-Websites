import { useState } from "react";
import axios from "axios";

function Appointment() {

  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    appointmentDate: "",
    appointmentTime: "",
    disease: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const bookAppointment = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:3000/appointment/book",
        form
      );

      alert(res.data.message);

    } catch (err) {

      alert(err.response?.data?.message || "Booking Failed");

    }

  };

  return (

    <div>

      <h2>Book Appointment</h2>

      <form onSubmit={bookAppointment}>

        <input
          name="patient"
          placeholder="Patient ID"
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="doctor"
          placeholder="Doctor ID"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="date"
          name="appointmentDate"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="time"
          name="appointmentTime"
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="disease"
          placeholder="Disease"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Book Appointment
        </button>

      </form>

    </div>

  );

}

export default Appointment;