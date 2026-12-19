function DoctorCard({ name, specialization }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "20px",
        margin: "10px",
        borderRadius: "10px"
      }}
    >
      <h2>{name}</h2>

      <p>{specialization}</p>

      <button>Book Appointment</button>
    </div>
  );
}

export default DoctorCard;