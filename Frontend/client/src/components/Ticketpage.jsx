import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Ticketpage.css"

const TicketPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state;

  const handleUpdate = () => {
    if (!booking) return;
    console.log('[Frontend] Navigate -> /update with booking:', booking);
    navigate("/update", { state: booking });
  };

  const handleDelete = async () => {
    if (!booking || !booking._id) return;
    try {
      console.log('[Frontend] DELETE /ticket/:id id:', booking._id);
      const { data } = await axios.delete(`http://localhost:5000/ticket/${booking._id}`);
      console.log('[Frontend] DELETE /ticket response:', data);
      alert("Booking deleted successfully!");
      navigate("/");
    } catch (error) {
      console.error("Failed to delete booking:", error);
      const msg = error?.response?.data?.error || "Failed to delete booking. Try again.";
      alert(msg);
    }
  };

  if (!booking) return <h2>No booking details found</h2>;

  return (
    <div className="ticket-container">
      <h1>🎟 Your Ticket</h1>
      <p><strong>Name:</strong> {booking.name}</p>
      <p><strong>Phone:</strong> {booking.phone}</p>
      <p><strong>Email:</strong> {booking.email}</p>
      <p><strong>Tickets:</strong> {booking.ticket}</p>

      <div className="ticket-buttons">
        <button onClick={handleUpdate}>Update</button>
        <button onClick={handleDelete}>Delete</button>
      </div>

      <h3>✅ Booking Confirmed!</h3>
    </div>
  );
};

export default TicketPage;