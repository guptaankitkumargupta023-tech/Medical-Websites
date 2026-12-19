import { useState } from "react";
import axios from "axios";

function PatientRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const registerPatient = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/patient/register",
        form
      );

      alert(res.data.message);

      // Registration successful hone ke baad form clear
      setForm({
        name: "",
        email: "",
        password: "",
        age: "",
        gender: "",
        phone: ""
      });

    } catch (err) {
      console.log("Registration Error:", err);
      console.log("Backend Error:", err.response?.data);

      alert(
        err.response?.data?.message ||
        err.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div>
      <h2>Patient Register</h2>

      <form onSubmit={registerPatient}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          name="gender"
          placeholder="Gender"
          value={form.gender}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          name="phone"
          type="tel"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <br />
        <br />

        <button type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default PatientRegister;