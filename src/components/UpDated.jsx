import React, { useState } from "react";
import "./Updated.css";

export default function InventoryApp() {
  const [assets, setAssets] = useState([]);

  const [form, setForm] = useState({
    name: "",
    status: "In Use",
    model: "",
    user: "",
    specs: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addAsset = () => {
    // if (!form.name || !form.model) return;

    const newAsset = {
      id: Date.now(),
      ...form,
    };

    setAssets([...assets, newAsset]);

    setForm({
      name: "",
      status: "In Use",
      model: "",
      user: "",
      specs: "",
    });
  };

  const updateAsset = (id, field, value) => {
    const updated = assets.map((asset) =>
      asset.id === id ? { ...asset, [field]: value } : asset
    );
    setAssets(updated);
  };

  const deleteAsset = (id) => {
    setAssets(assets.filter((asset) => asset.id !== id));
  };

  return (
    <div className="inventory-container">
      {/* <h2 className="title">IT Asset Inventory</h2> */}

      {/* Add Asset Form */}
      <div className="form-container">
        <h4>Add New Asset</h4>

        <input
          className="input"
          name="name"
          placeholder="Asset Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          className="input"
          name="model"
          placeholder="Model"
          value={form.model}
          onChange={handleChange}
        />

        <input
          className="input"
          name="user"
          placeholder="Assigned User"
          value={form.user}
          onChange={handleChange}
        />

        <input
          className="input"
          name="specs"
          placeholder="Specifications"
          value={form.specs}
          onChange={handleChange}
        />

        <select
          className="select"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="In Use">In Use</option>
          <option value="In Repair">In Repair</option>
          <option value="Retired">Retired</option>
        </select>

        <button
          className="Button-add"
          onClick={addAsset}
       
        >
          Add Asset
        </button>
      </div>

      {/* Table */}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Model</th>
            <th>User</th>
            <th>Specs</th>
            {/* <th>Actions</th> */}
          </tr>
        </thead>

        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td>{asset.name}</td>

              <td>
                <select
                  className="select"
                  value={asset.status}
                  onChange={(e) =>
                    updateAsset(asset.id, "status", e.target.value)
                  }
                >
                  <option value="In Use">In Use</option>
                  <option value="In Repair">In Repair</option>
                  <option value="Retired">Retired</option>
                </select>
              </td>

              <td>
                <input
                  className="input-table"
                  value={asset.model}
                  onChange={(e) =>
                    updateAsset(asset.id, "model", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  className="input-table"
                  value={asset.user}
                  onChange={(e) =>
                    updateAsset(asset.id, "user", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  className="input-table"
                  value={asset.specs}
                  onChange={(e) =>
                    updateAsset(asset.id, "specs", e.target.value)
                  }
                />
              </td>

              <td className="button-add">
                <button onClick={() => deleteAsset(asset.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}