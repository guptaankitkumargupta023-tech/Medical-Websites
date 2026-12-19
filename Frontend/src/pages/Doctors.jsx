import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import DoctorCard from "../components/DoctorCard.jsx";

function Doctors() {

  const doctors = [

    {
      name: "Dr. Ankit Sharma",
      specialization: "Cardiologist"
    },

    {
      name: "Dr. Neha Verma",
      specialization: "Dentist"
    },

    {
      name: "Dr. Rahul Singh",
      specialization: "Neurologist"
    }

  ];

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>

        <h1>Our Doctors</h1>

        {
          doctors.map((doctor, index) => (

            <DoctorCard
              key={index}
              name={doctor.name}
              specialization={doctor.specialization}
            />

          ))
        }

      </div>

      <Footer />
    </>
  );
}

export default Doctors;