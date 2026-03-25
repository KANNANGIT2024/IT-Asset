// server.js

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Sample data (you can replace this with MongoDB or any DB)
const assets = [
  {
    name: "Asus Laptop",
    id: "AID1000",
    category: "IT Hardware",
    subCategory: "Desktop",
    type: "Own",
    model: "EL20198",
    assignedTo: "Muthu",
    role: "CEO",
    date: "09/04/2024",
    status: "Assigned",
  },
  {
    name: "HP Laptop",
    id: "AID1001",
    category: "IT Hardware",
    subCategory: "Desktop",
    type: "Own",
    model: "EL20211",
    assignedTo: "Masood",
    role: "Project Manager",
    date: "09/04/2024",
    status: "Assigned",
  },
  // Add more assets as required...
];

// GET endpoint for assets
app.get("/assets", (req, res) => {
  res.json({
    success: true,
    data: assets,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});