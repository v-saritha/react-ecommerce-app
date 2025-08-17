import React, { useState } from "react";

export default function Checkout() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "upi",
    upiId: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.paymentMethod === "upi" && !formData.upiId) {
      alert("Please enter your UPI ID");
      return;
    }

    alert(`Order placed successfully using ${formData.paymentMethod.toUpperCase()}`);
  };

  return (
    <div style={{
      maxWidth: "500px",
      margin: "20px auto",
      padding: "20px",
      background: "#fff",
      borderRadius: "8px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)"
    }}>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <h3>Customer Information</h3>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />
        <textarea
          name="address"
          placeholder="Shipping Address"
          value={formData.address}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
        />

        <h3>Payment Method</h3>
        <label>
          <input
            type="radio"
            name="paymentMethod"
            value="upi"
            checked={formData.paymentMethod === "upi"}
            onChange={handleChange}
          /> UPI
        </label>
        <label style={{ marginLeft: "20px" }}>
          <input
            type="radio"
            name="paymentMethod"
            value="cod"
            checked={formData.paymentMethod === "cod"}
            onChange={handleChange}
          /> Cash on Delivery
        </label>

        {formData.paymentMethod === "upi" && (
          <input
            type="text"
            name="upiId"
            placeholder="Enter your UPI ID (e.g., name@upi)"
            value={formData.upiId}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          />
        )}

        <button type="submit" style={{
          width: "100%",
          padding: "10px",
          background: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          marginTop: "10px"
        }}>
          Place Order
        </button>
      </form>
    </div>
  );
}
