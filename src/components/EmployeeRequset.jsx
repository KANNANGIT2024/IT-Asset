import React, { useState } from "react";
import "./AssetRequestForm.css"; 

const AssetRequestForm = () => {
  const [formData, setFormData] = useState({
    employeeName: "",
    employeeId: "",
    assetType: "Laptop",
    reason: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Request Sent:", formData);
    alert("Request sent to manager successfully!");

    setFormData({
      employeeName: "",
      employeeId: "",
      assetType: "Laptop",
      reason: "",
    });
  };

  return (
    <div className="container">
      <h2>IT Asset Request</h2>
      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          name="employeeName"
          placeholder="Employee Name"
          value={formData.employeeName}
          onChange={handleChange}
          required
          className="input"
        />

        <input
          type="text"
          name="employeeId"
          placeholder="Employee ID"
          value={formData.employeeId}
          onChange={handleChange}
          required
          className="input"
        />

        <select
          name="assetType"
          value={formData.assetType}
          onChange={handleChange}
          className="input"
        >
          <option value="Laptop">Laptop</option>
          <option value="Monitor">Monitor</option>
          <option value="Keyboard">Keyboard</option>
        </select>

        <textarea
          name="reason"
          placeholder="Reason for request"
          value={formData.reason}
          onChange={handleChange}
          required
          className="textarea"
        />

        <button type="submit" className="button">
          Send Request
        </button>
      </form>
    </div>
  );
};

export default AssetRequestForm;