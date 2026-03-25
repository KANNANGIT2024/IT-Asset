// import React from "react";
// import "./Head.css";
// import { Menu, Home, ShoppingCart, Users, Funnel, Search } from "lucide-react";
// // import Dropdown from "./Dropdown";

// function Head() {
//   return (
//     <>
//       <div className="heading">
//         <h1>Kadit Asset </h1>
//       </div>
//       <div className="header-container">
//         <div className="left-section">
//           <div  class="dropdown">
//             <button className="icon-btn">
//               <Menu size={18} />
//             </button>
//             <div class="dropdown-content">
//               <h3>Asset Managemant</h3>
//               <h3>Udate Inventory</h3>
//               <h3>Insights</h3>
//               <h3>Asset Request and retuern</h3>
//               <h3>Asset Allocation</h3>
//             </div>
//           </div>

//           <button className="icon-btn">
//             <Home size={18} />
//           </button>

//           <button className="nav-btn">
//             <ShoppingCart size={16} />
//             Assign Assets
//           </button>

//           <button className="nav-btn">
//             <ShoppingCart size={16} />
//             Return Assets
//           </button>

//           <button className="nav-btn">
//             <Users size={16} />
//             Users
//           </button>
//         </div>

//         <div className="right-section">
//           <div className="search-wrapper">
//             <Search size={16} className="search-icon" />
//             <input type="text" placeholder="Search" className="search-box" />
//             <Funnel size={16} className="funnel-icon" />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Head;

import React, { useState } from "react";
import "./Head.css";
import { Menu, Home, ShoppingCart, Users, Funnel, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Head() {
  const [Open, setOpen] = useState();
  const navigate = useNavigate();
  const toggleDropdown = () => setOpen(!Open);

  const goToDropdown = () => {
    navigate("/Updated");
  };
  const goToRequest = () => {
    navigate("/ goToRequest");
  };
  const goToReturn = () => {
    navigate("/goToReturn");
  };

  const goToAllocation = () => {
    navigate("/goToAllocation");
  };
  return (
    <>
      <div className="heading">
        <div>
          {" "}
          <h1>Kadit Asset</h1>
        </div>
        <button className="nav-btn">
          <Users size={16} />
          Users
        </button>
      </div>

      <div className="header-container">
        <div className="left-section">
          {/* <div className="dropdown">
            <button className="icon-btn" onClick={toggleDropdown}>
              <Menu size={18} />
            </button>

            {Open && (
              <div className="dropdown-content">
                <h3>Asset Management</h3>
                <h3  onClick={goToDropdown} >Update Inventory</h3>
                <h3>Insights</h3>
                <h3 onClick={goToReturn }  >Assign Details</h3>
                <h3 onClick={goToAllocation } >Filters</h3>
              </div>
            )}
          </div> */}

          <button className="icon-btn">
            <Home size={18} />
          </button>

          <button className="nav-btn">
            <ShoppingCart size={16} />
            Asset Management
          </button>

          <button className="nav-btn">
            <ShoppingCart size={16} />
            <div onClick={goToDropdown}> Update Inventory</div>
          </button>

          <button className="nav-btn">
            <ShoppingCart size={16} />
            <div onClick={goToReturn}>Assign Request</div>
          </button>

          <button className="nav-btn">
            <ShoppingCart size={16} />
            Return Assets
          </button>

          <button className="nav-btn">
            <ShoppingCart size={16} />
            <div onClick={goToRequest}> Assign Status</div>
          </button>
        </div>

        <div className="right-section">
          <div className="search-wrapper">
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Search" className="search-box" />
            <Funnel size={16} className="funnel-icon" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Head;
