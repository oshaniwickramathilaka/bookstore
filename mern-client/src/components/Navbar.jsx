import React, { useContext } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBarsStaggered, FaStore} from "react-icons/fa6";
import "../App.css"; // Adjust path if App.css is in another folder
import { AuthContext } from "../contacts/AuthProvider";
//import "./Navbar.css"; // Make sure this is where the styles above are saved
import SideBar from "../dashboard/SideBar";

const Navbar = () => {
  const {user} =useContext(AuthContext)
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  }
  console.log(user)
  return (
    <>
    <nav className="navbar-container">
       <div className="menu-button" onClick={toggleSidebar}>
        <FaBarsStaggered style={{color:'white'}} className="menu-icon" />
       
      </div>

      <ul className="navbar-items">
        <li>
          <Link to="/" className="navbar-link">Home</Link>
        </li>
        <li>
          <Link to="/shop" className="navbar-link">Shop</Link>
        </li>
        <li>
          <Link to="/about" className="navbar-link">About</Link>
        </li>
        <li>
          <Link to="/blog" className="navbar-link">Blog</Link>
        </li>
        <li>
          <Link to="/sell" className="navbar-link">Sell</Link>
        </li>
      </ul>
      <Link to="/" className="navbar-logo">
        <FaStore style={{ marginRight: "0.5rem" }} />
        BookNest
      </Link>

     
    </nav>
     <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
     </>
  );
};

export default Navbar;
