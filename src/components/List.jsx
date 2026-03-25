// import React from "react";
// import "./List.css";

// const data = [
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20199",
//     assignedTo: "Manisankar",
//     role: "IT Head",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "HP Laptop",
//     id: "AID1001",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20211",
//     assignedTo: "Masood",
//     role: "Project Manager",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha Sithiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20202",
//     assignedTo: "Kannan",
//     role: "Frondend Developer",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "HP Laptop",
//     id: "AID1001",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20203",
//     assignedTo: "Iyyammal Palani",
//     role: "Project Lead",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20204",
//     assignedTo: "bala Suja",
//     role: "Full Stack",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20205",
//     assignedTo: "Siva",
//     role: "Developer",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "HP Laptop",
//     id: "AID1001",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20206",
//     assignedTo: "Pradeep",
//     role: "Project Manager",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20207",
//     assignedTo: "Saraswathi",
//     role: "QA Analyst",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20208",
//     assignedTo: "Sudha",
//     role: "HR Associate",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "HP Laptop",
//     id: "AID1001",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20209",
//     assignedTo: "Sudalai mani",
//     role: "IT Operation",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20200",
//     assignedTo: "Irudayaraj",
//     role: "UI-UX Designer",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20200",
//     assignedTo: "Manakavoo",
//     role: "Developer",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "HP Laptop",
//     id: "AID1001",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20200",
//     assignedTo: "sakthivel",
//     role: "IT Operation",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20200",
//     assignedTo: "Manimozhyan",
//     role: "IT Operation",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
// ];
// const subCategories = {
//   "IT Hardware": ["Desktop", "Laptop", "Printer"],
//   Software: ["MS Office", "OS", "Antivirus"],
// };

// function List() {
//   return (
//     <div className="table-container">
//       <div className="table-header">
//         <div>Asset Name</div>
//         <div>Asset ID</div>
//         <div>Category</div>
//         <div>Sub Category</div>
//         <div>Asset Type</div>
//         <div>Model</div>
//         <div>Assigned To</div>
//         <div>Assigned Date</div>
//         <div>Status</div>
//       </div>

//       {/* Rows */}
//       {data.map((item, index) => (
//         <div className="table-row" key={index}>
//           <div className="asset-name">{item.name}</div>
//           <div>{item.id}</div>

//           <div>
//             <select defaultValue={item.category}>
//               <option>IT Hardware</option>
//               <option>Software</option>
//             </select>
//           </div>

//           <div className="category">
//             <select defaultValue={item.subCategory}>
//               <option>Desktop</option>
//               <option>MS Office</option>
//             </select>
//           </div>


//           <div className="type">{item.type}</div>
//           <div>{item.model}</div>

//           <div className="assigned">
//             <div>
//               <p>{item.assignedTo}</p>
//               <span>{item.role}</span>
//             </div>
//           </div>

//           <div>{item.date}</div>

//           <div>
//             <select defaultValue={item.status}>
//               <option>Assigned</option>
//               <option>Available</option>
//             </select>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default List;

// import React, { useState, useEffect } from "react";
// import "./List.css";

// const subCategoryOptions = {
//   "IT Hardware": ["Desktop", "Laptop", "Server"],
//   "Software": ["MS Office", "Antivirus", "Operating System"],
// };

// const data = [
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//     {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//     {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//     {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//     {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//     {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },

// ];

// function List() {
//   const [rows, setRows] = useState([]);

//   useEffect(() => {
//     const updated = data.map((item) => ({
//       ...item,
//       subCategory: subCategoryOptions[item.category]?.includes(
//         item.subCategory
//       )
//         ? item.subCategory
//         : subCategoryOptions[item.category][0],
//     }));
//     setRows(updated);
//   }, []);

//   //  Category change
//   const handleCategoryChange = (index, value) => {
//     const updatedRows = [...rows];
//     updatedRows[index].category = value;

//     // auto change subcategory
//     updatedRows[index].subCategory = subCategoryOptions[value][0];

//     setRows(updatedRows);
//   };

//   //  SubCategory change
//   const handleSubCategoryChange = (index, value) => {
//     const updatedRows = [...rows];
//     updatedRows[index].subCategory = value;
//     setRows(updatedRows);
//   };

//   return (
//     <div className="table-container">
//       {/* Header */}
//       <div className="table-header">
//         <div>Asset Name</div>
//         <div>Asset ID</div>
//         <div>Category</div>
//         <div>Sub Category</div>
//         <div>Asset Type</div>
//         <div>Model</div>
//         <div>Assigned To</div>
//         <div>Assigned Date</div>
//         <div>Status</div>
//       </div>

//       {/* Rows */}
//       {rows.map((item, index) => (
//         <div className="table-row" key={index}>
//           <div className="asset-name">{item.name}</div>
//           <div>{item.id}</div>

//           {/* Category */}
//           <div>
//             <select
//               value={item.category}
//               onChange={(e) =>
//                 handleCategoryChange(index, e.target.value)
//               }
//             >
//               <option value="IT Hardware">IT Hardware</option>
//               <option value="Software">Software</option>
//             </select>
//           </div>

//           {/* SubCategory (Dynamic ) */}
//           <div>
//             <select
//               value={item.subCategory}
//               onChange={(e) =>
//                 handleSubCategoryChange(index, e.target.value)
//               }
//             >
//               {subCategoryOptions[item.category].map((sub, i) => (
//                 <option key={i} value={sub}>
//                   {sub}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>{item.type}</div>
//           <div>{item.model}</div>

//           <div>
//             <p>{item.assignedTo}</p>
//             <span>{item.role}</span>
//           </div>

//           <div>{item.date}</div>

//           {/* Status */}
//           <div>
//             <select value={item.status}>
//               <option>Assigned</option>
//               <option>Available</option>
//             </select>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default List;

// import React, { useState } from "react";
// import "./List.css";

// const initialData = [
//   {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//    {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//    {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//    {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//    {
//     name: "Asus Laptop",
//     id: "AID1000",
//     category: "IT Hardware",
//     subCategory: "Desktop",
//     type: "Own",
//     model: "EL20198",
//     assignedTo: "Muthu",
//     role: "CEO",
//     date: "09/04/2024",
//     status: "Assigned",
//   },
//   {
//     name: "iPhone 11 Pro",
//     id: "AID1002",
//     category: "Software",
//     subCategory: "MS Office",
//     type: "Lease",
//     model: "EL20201",
//     assignedTo: "Sumaiha",
//     role: "Scrum Master",
//     date: "09/04/2024",
//     status: "Assigned",
//   }
// ];

// const subCategories = {
//   "IT Hardware": ["Desktop", "Laptop", "Printer"],
//   "Software": ["MS Office", "OS", "Antivirus"]
// };

// function List() {
//   const [tableData, setTableData] = useState(initialData);

//   const handleCategoryChange = (index, value) => {
//     const updated = [...tableData];
//     updated[index].category = value;
//     updated[index].subCategory = ""; // reset
//     setTableData(updated);
//   };

//   const handleSubCategoryChange = (index, value) => {
//     const updated = [...tableData];
//     updated[index].subCategory = value;
//     setTableData(updated);
//   };

//   const handleStatusChange = (index, value) => {
//     const updated = [...tableData];
//     updated[index].status = value;
//     setTableData(updated);
//   };

//   return (
//     <div className="table-container">

//       {/* Header */}
//       <div className="table-header">
//         <div>Asset Name</div>
//         <div>Asset ID</div>
//         <div>Category</div>
//         <div>Sub Category</div>
//         <div>Type</div>
//         <div>Model</div>
//         <div>Assigned To</div>
//         <div>Date</div>
//         <div>Status</div>
//       </div>

//       {/* Rows */}
//       {tableData.map((item, index) => (
//         <div className="table-row" key={index}>
//           <div>{item.name}</div>
//           <div>{item.id}</div>

//           {/* Category */}
//           <div>
//             <select
//               value={item.category}
//               onChange={(e) =>
//                 handleCategoryChange(index, e.target.value)
//               }
//             >
//               <option value="">Select</option>
//               <option value="IT Hardware">IT Hardware</option>
//               <option value="Software">Software</option>
//             </select>
//           </div>

//           {/* Sub Category */}
//           <div>
//             <select
//               value={item.subCategory}
//               onChange={(e) =>
//                 handleSubCategoryChange(index, e.target.value)
//               }
//             >
//               <option value="">Select</option>
//               {item.category &&
//                 subCategories[item.category].map((sub, i) => (
//                   <option key={i} value={sub}>
//                     {sub}
//                   </option>
//                 ))}
//             </select>
//           </div>

//           <div>{item.type}</div>
//           <div>{item.model}</div>

//           <div>
//             <p>{item.assignedTo}</p>
//             <span>{item.role}</span>
//           </div>

//           <div>{item.date}</div>

//           {/* Status */}
//           <div>
//             <select
//               value={item.status}
//               onChange={(e) =>
//                 handleStatusChange(index, e.target.value)
//               }
//             >
//               <option value="Assigned">Assigned</option>
//               <option value="Available">Available</option>
//             </select>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default List;


// List.js

import React, { useEffect, useState } from "react";
import "./List.css"; // Ensure you have the right styles for your table

const BASE_URL = "http://localhost:5000"; // Backend URL

function List() {
  const [data, setData] = useState([]);

  // Fetch assets data from backend on component mount
  useEffect(() => {
    fetch(`${BASE_URL}/assets`)
      .then((res) => res.json()) // Parse JSON response
      .then((response) => {
        if (response.success) {
          setData(response.data); // Set data in state if response is successful
        }
      })
      .catch((err) => console.error("Error fetching data:", err)); // Log errors if any
  }, []); // Empty dependency array to run effect only once on mount

  return (
    <div className="table-container">
      {/* Table Header */}
      <div className="table-header">
        <div>Asset Name</div>
        <div>Asset ID</div>
        <div>Category</div>
        <div>Sub Category</div>
        <div>Asset Type</div>
        <div>Model</div>
        <div>Assigned To</div>
        <div>Assigned Date</div>
        <div>Status</div>
      </div>

      {/* Table Rows (Rendering data dynamically from the API) */}
      {data.map((item, index) => (
        <div className="table-row" key={index}>
          <div className="asset-name">{item.name}</div>
          <div>{item.id}</div>

          <div>
            <select defaultValue={item.category}>
              <option>IT Hardware</option>
              <option>Software</option>
            </select>
          </div>

          <div>
            <select defaultValue={item.subCategory}>
              <option>Desktop</option>
              <option>Laptop</option>
              <option>MS Office</option>
            </select>
          </div>

          <div>{item.type}</div>
          <div>{item.model}</div>

          <div>
            <p>{item.assignedTo}</p>
            <span>{item.role}</span>
          </div>

          <div>{item.date}</div>

          <div>
            <select defaultValue={item.status}>
              <option>Assigned</option>
              <option>Available</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}

export default List;