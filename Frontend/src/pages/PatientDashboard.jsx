import { useEffect, useState } from "react";
import axios from "axios";

function PatientDashboard() {

  const [patient, setPatient] = useState({});

  useEffect(() => {

    axios
      .get("http://localhost:3000/patient/dashboard")
      .then((res) => {

        setPatient(res.data.patient);

      })
      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <div>

      <h1>Patient Dashboard</h1>

      <h3>Name : {patient.name}</h3>

      <h3>Email : {patient.email}</h3>

      <h3>Phone : {patient.phone}</h3>

    </div>

  );

}

export default PatientDashboard;