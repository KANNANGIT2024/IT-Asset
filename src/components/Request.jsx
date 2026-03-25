import React, { useState } from "react";
import "./Request.css";

const initialData = [
  {
    id: "REQ-01",
    requestedBy: "adam@zylker.com",
    item: "MacBook Pro",
    requestedOn: "June 22, 2023 09:23 PM",
    expectedBy: "2025-06-27",
    approval: "Yes",
  },
  {
    id: "REQ-02",
    requestedBy: "chloe@zylker.com",
    item: "Google 45 Adapter",
    requestedOn: "June 22, 2023 09:23 PM",
    expectedBy: "2025-06-30",
    approval: "Yes",
  },
];

export default function RequestTable() {
  const [data, setData] = useState(initialData);

  const handleChange = (index, field, value) => {
    const updated = [...data];
    updated[index][field] = value;
    setData(updated);
  };

  const addRow = () => {
    setData([
      ...data,
      {
        id: `REQ-${String(data.length + 1).padStart(2, "0")}`,
        requestedBy: "",
        item: "",
        requestedOn: new Date().toLocaleString(),
        expectedBy: "",
        approval: "Yes",
      },
    ]);
  };

  const getBadgeClass = (item) => {
    if (item.includes("Mac")) return "blue";
    if (item.includes("Google")) return "pink";
    if (item.includes("Mouse")) return "gray";
    if (item.includes("Monitor")) return "red";
    return "gray";
  };

  return (
    <div className="table-container">
      <button className="add-btn" onClick={addRow}>
        + Add Request
      </button>

      <table className="request-table">
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Requested By</th>
            <th>Request Items</th>
            <th>Requested On</th>
            <th>Expected By</th>
            <th>Manager Approval</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td>{row.id}</td>

              {/* Email */}
              <td>
                <input
                  value={row.requestedBy}
                  onChange={(e) =>
                    handleChange(index, "requestedBy", e.target.value)
                  }
                  placeholder="Enter email"
                />
              </td>

              {/* Item with badge */}
              <td>
                <div className={`badge ${getBadgeClass(row.item)}`}>
                  <span
                    className={`badge-dot ${getBadgeClass(row.item)}-dot`}
                  ></span>

                  <select
                    value={row.item}
                    onChange={(e) =>
                      handleChange(index, "item", e.target.value)
                    }
                  >
                    <option value="">Select Item</option>
                    <option>MacBook Pro</option>
                    <option>Google 45 Adapter</option>
                    <option>Dell Pro Wireless Mouse</option>
                    <option>Dell 24 FHD Monitor</option>
                  </select>
                </div>
              </td>

              {/* Requested On */}
              <td>{row.requestedOn}</td>

              {/* Expected Date */}
              <td>
                <input
                  type="date"
                  value={row.expectedBy}
                  onChange={(e) =>
                    handleChange(index, "expectedBy", e.target.value)
                  }
                />
              </td>

              {/* Approval */}
              <td>
                <div className="approval">
                  <span className="approval-dot"></span>

                  <select
                    value={row.approval}
                    onChange={(e) =>
                      handleChange(index, "approval", e.target.value)
                    }
                  >
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}