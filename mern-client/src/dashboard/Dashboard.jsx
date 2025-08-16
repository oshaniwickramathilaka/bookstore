// Dashboard.jsx
import React from "react";
import Navbar from "../components/Navbar";
import PopularBooks from "../home/PopularBooks";
import SideBar from "./SideBar";
import Review from "../home/Review";
const Dashboard = () => {
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "serif" }}>
      {/* Sidebar - fixed width on the left */}
      <div style={{ width: "70px" }}>
        <SideBar />
      </div>

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "20px",
        }}
      >
        {/* Top Navbar */}
        <Navbar />

        {/* Page Content - stacked vertically */}
        
        
           
          {/* Lower section */}
          <div style={{ width:"900px",   paddingTop: "40px" ,paddingLeft:"180px"}}>
            <PopularBooks />
             <Review/>

          </div>
          
       </div>
    </div>
  );
};

export default Dashboard;
