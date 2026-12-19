import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function About() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>About PageUs</h1>

        <p>
          Welcome to Medical Website.
        </p>

        <p>
          We provide online doctor consultation and appointment booking.
        </p>

        <p>
          Our mission is to provide quality healthcare services.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default About;