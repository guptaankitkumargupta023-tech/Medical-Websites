import { useEffect, useState } from "react";
import axios from "axios";

function DoctorDashboard() {

  const [doctor, setDoctor] = useState({});

  useEffect(() => {

    axios
      .get("http://localhost:3000/doctor/dashboard")
      .then((res) => {

        setDoctor(res.data.doctor);

      })
      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <div>

      <h1>Doctor Dashboard</h1>

      <h3>Name : {doctor.name}</h3>

      <h3>Email : {doctor.email}</h3>

      <h3>Specialization : {doctor.specialization}</h3>

    </div>

  );

}

export default DoctorDashboard;