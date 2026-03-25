import React from "react";
import "./Fillters.css";

export default function Filters() {
  return (
    <div className="filters-container">
      <select className="filters-select">
        <option>All Types</option>
        <option>Laptop</option>
        <option>Mobile</option>
      </select>

      <select className="filters-select">
        <option>All Status</option>
        <option>Available</option>
        <option>Allocated</option>
      </select>

      <input
        type="text"
        placeholder="Search employee"
        className="filters-input"
      />
    </div>
  );
}