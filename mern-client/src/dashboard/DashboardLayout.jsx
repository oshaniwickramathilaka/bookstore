// DashboardLayout.jsx
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="dashboard-layout">
      <SideBar isOpen={isOpen} toggleSidebar={() => setIsOpen(!isOpen)} />
      <main className={`main-content ${isOpen ? "Sidebar-open" : ""}`}>
        <Outlet />
      </main>
    </div>
  );
};


export default DashboardLayout;
