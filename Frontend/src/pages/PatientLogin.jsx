import { useState } from "react";
import axios from "axios";

function PatientLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginPatient = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:3000/patient/login",
        {
          email,
          password
        }
      );

      alert(res.data.message);

    } catch (err) {

      alert(err.response?.data?.message || "Login Failed");

    }
  };

  return (
    <div className="container">

      <h2>Patient Login</h2>

      <form onSubmit={loginPatient}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );

}

export default PatientLogin;