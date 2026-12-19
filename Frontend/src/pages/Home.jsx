import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Footer from "../components/Footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section style={{ padding: "30px", textAlign: "center" }}>
        <h2>Our Services</h2>
        <p>✔ General Checkup</p>
        <p>✔ Heart Specialist</p>
        <p>✔ Dental Care</p>
        <p>✔ Eye Specialist</p>
        <p>✔ Online Appointment</p>
      </section>

      <Footer />
    </>
  );
}

export default Home;