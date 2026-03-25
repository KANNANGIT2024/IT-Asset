import React, { useState } from "react";
import "./ReturnAssetForm.css";

function ReturnAssetForm() {
  const [formData, setFormData] = useState({
    employeeName: "",
    employeeId: "",
    assetId: "",
    assetType: "",
    condition: "",
    returnDate: "",
    remarks: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container">
      {/* <h2>Return Asset</h2> */}

      <form className="form">

        <input
          type="text"
          name="employeeName"
          placeholder="Employee Name"
          value={formData.employeeName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="employeeId"
          placeholder="Employee ID"
          value={formData.employeeId}
          onChange={handleChange}
        />

        <input
          type="text"
          name="assetId"
          placeholder="Asset ID"
          value={formData.assetId}
          onChange={handleChange}
        />

        <select
          name="assetType"
          value={formData.assetType}
          onChange={handleChange}
        >
          <option value="Laptop">Laptop</option>
          <option value="Monitor">Monitor</option>
          <option value="Keyboard">Keyboard</option>
        </select>

        <select
          name="condition"
          value={formData.condition}
          onChange={handleChange}
        >
          <option value="Good">Good</option>
          <option value="Damaged">Damaged</option>
        </select>

        <input
          type="date"
          name="returnDate"
          value={formData.returnDate}
          onChange={handleChange}
        />

        <textarea
          name="remarks"
          placeholder="Remarks"
          value={formData.remarks}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>

      </form>
    </div>
  );
};

export default ReturnAssetForm;


// import React, { useState } from "react";
// import "./ReturnAssetForm.css";

// function ReturnAssetForm() {
//   const [formData, setFormData] = useState({
//     employeeName: "",
//     employeeId: "",
//     assetId: "",
//     assetType: "Laptop",
//     condition: "Good",
//     returnDate: "",
//     remarks: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // ✅ NEW: submit function
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:5000/send-mail", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const result = await res.text();
//       alert(result);

//       // reset form
//       setFormData({
//         employeeName: "",
//         employeeId: "",
//         assetId: "",
//         assetType: "Laptop",
//         condition: "Good",
//         returnDate: "",
//         remarks: "",
//       });

//     } catch (err) {
//       console.error(err);
//       alert("Error sending mail ❌");
//     }
//   };

//   return (
//     <div className="container">
//       <form className="form" onSubmit={handleSubmit}>
        
//         <input
//           type="text"
//           name="employeeName"
//           placeholder="Employee Name"
//           value={formData.employeeName}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="employeeId"
//           placeholder="Employee ID"
//           value={formData.employeeId}
//           onChange={handleChange}
//         />

//         <input
//           type="text"
//           name="assetId"
//           placeholder="Asset ID"
//           value={formData.assetId}
//           onChange={handleChange}
//         />

//         <select
//           name="assetType"
//           value={formData.assetType}
//           onChange={handleChange}
//         >
//           <option value="Laptop">Laptop</option>
//           <option value="Monitor">Monitor</option>
//           <option value="Keyboard">Keyboard</option>
//         </select>

//         <select
//           name="condition"
//           value={formData.condition}
//           onChange={handleChange}
//         >
//           <option value="Good">Good</option>
//           <option value="Damaged">Damaged</option>
//         </select>

//         <input
//           type="date"
//           name="returnDate"
//           value={formData.returnDate}
//           onChange={handleChange}
//         />

//         <textarea
//           name="remarks"
//           placeholder="Remarks"
//           value={formData.remarks}
//           onChange={handleChange}
//         />

//         <button type="submit">Submit</button>

//       </form>
//     </div>
//   );
// }

// export default ReturnAssetForm;