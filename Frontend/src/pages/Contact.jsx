import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function Contact() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px" }}>

        <h1>Contact Us</h1>

        <p>Email : medical@gmail.com</p>

        <p>Phone : +91-9876543210</p>

        <p>Address : Lucknow, Uttar Pradesh</p>

      </div>

      <Footer />
    </>
  );
}

export default Contact;