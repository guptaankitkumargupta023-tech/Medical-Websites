import { useState } from "react";

function AppointmentForm() {
  const [name, setName] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    alert("Appointment Booked Successfully");
  };

  return (
    <form onSubmit={submitHandler}>

      <input
        type="text"
        placeholder="Patient Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button type="submit">
        Book Appointment
      </button>

    </form>
  );
}

export default AppointmentForm;