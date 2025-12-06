import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Updatepage.css"

const Updatepage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const booking = location.state;
  const id = booking?._id;

  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    email: "",
    ticket: "1",     // keep string for the input
    payment: "GPay",
    card: "",
    pin: "",
    ref: "",
  });

  useEffect(() => {
    if (booking) {
      setFormData({
        fullname: booking.name ?? "",
        phone: booking.phone ?? "",
        email: booking.email ?? "",
        ticket: String(booking.ticket ?? "1"),
        payment: booking.payment ?? "GPay",
        card: booking.card ?? "",
        pin: booking.pin ?? "",
        ref: booking.ref ?? "",
      });
      console.log('[Frontend] Loaded booking into UpdateForm:', booking);
    } else {
      navigate('/');
    }
  }, [booking, navigate]);

  const handleChange = (e) => {
    const { fullname, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [fullname]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) {
      alert("Error: Missing booking ID. Cannot update.");
      return;
    }

    try {
      const payload = {
        ...formData,
        ticket: Number(formData.ticket || 1),
      };
      if (payload.ref === "") delete payload.ref;

      console.log('[Frontend] PUT /ticket/:id id:', id, 'payload:', payload);

      const { data } = await axios.put(`http://localhost:5000/ticket/${id}`, payload);

      console.log('[Frontend] PUT /ticket response:', data);
      alert("Booking updated successfully!");
      navigate("/ticket", { state: data });
    } catch (error) {
      console.error("Update error:", error);
      const msg = error?.response?.data?.error || "Failed to update booking. Please try again.";
      alert(msg);
    }
  };

  const handleDelete = async () => {
    if (!id) return;

    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        console.log('[Frontend] DELETE /ticket/:id id:', id);
        const { data } = await axios.delete(`http://localhost:5000/ticket/${id}`);
        console.log('[Frontend] DELETE /ticket response:', data);
        alert("Booking deleted successfully!");
        navigate("/");
      } catch (error) {
        console.error("Delete error:", error);
        const msg = error?.response?.data?.error || "Failed to delete booking. Please try again.";
        alert(msg);
      }
    }
  };

  if (!booking) {
    return (
      <div className="container">
        <h2>No booking data found</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Update Booking</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Phone Number:</label>
        <input type="tel" name="phone" pattern="[0-9]{10}" value={formData.phone} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label>Number of Tickets:</label>
        <input type="number" name="ticket" min="1" value={formData.ticket ?? ""} onChange={handleChange} required />

        <label>Payment Option:</label>
        <select name="payment" value={formData.payment} onChange={handleChange} required>
          <option value="GPay">GPay</option>
          <option value="NetBanking">NetBanking</option>
          <option value="UPI">UPI</option>
          <option value="Others">Others</option>
        </select>

        <label>Credit Card Number:</label>
        <input type="text" name="card" value={formData.card} onChange={handleChange} required />

        <label>Card PIN:</label>
        <input type="password" name="pin" value={formData.pin} onChange={handleChange} required />

        <label>Referral Code (optional):</label>
        <input type="text" name="ref" value={formData.ref} onChange={handleChange} />

        <div className="form-actions">
          <button type="submit">Update Booking</button>
          <button type="button" onClick={handleDelete} className="delete-btn">Delete Booking</button>
        </div>
      </form>
    </div>
  );
};

export default Updatepage;