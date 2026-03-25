import React from "react";
import Nav from "./Nav";
import Head from "./Head";
import "./Home.css";
import List from "./List";
import AssetRequestForm  from "./EmployeeRequset";
function Home() {
  return (
    <>
      <div className="Home-grid">
        {/* <div className="nav-home">
          <Nav />
        </div> */}
        <div>
          <div className="head-home">
            <Head />
          </div>
          <div className="home-list">
            <List />
          </div>
          {/* <div>
            <AssetRequestForm  />
          </div> */}
        </div>
      </div>
    </>
  );
}

export default Home;
