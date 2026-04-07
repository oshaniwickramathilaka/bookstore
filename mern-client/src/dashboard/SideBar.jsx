import React, { useContext } from 'react'
import { Link } from 'react-router-dom';

import {
  HiChartPie,
  HiViewBoards,
  HiInbox,
  HiUser,
  HiShoppingBag,
  HiArrowSmRight,
  HiTable,
} from "react-icons/hi";
import { BiBuoy } from "react-icons/bi";
import '../App.css'
import { AuthContext } from '../contacts/AuthProvider';


const SideBar = ({ isOpen, toggleSidebar }) =>{ 
  const{user}=useContext(AuthContext)
  console.log(user)
  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
       <button className="close-btn" onClick={toggleSidebar}>✖</button>
      <h2>BookNest</h2>
      <ul>
        <li>
          <Link to="/dashboard" className="sidebar-link"><HiChartPie /> Dashboard  </Link>
            
         
        
        </li>
         
        
         <li>
          <Link to="/dashboard/upload" className="sidebar-link"><HiViewBoards /> Upload Book</Link>
          
        </li>
        
        
         
        <li>
          <Link to="/dashboard/manage" className="sidebar-link"> <HiInbox /> Edit Books</Link>
            
          
         
        </li>
         <li>
          <Link to="/signup" className="sidebar-link"> <HiUser /> Signup </Link>
            
         
         
          </li>
         
          <li>
          <Link to="/logout" className="sidebar-link"><HiShoppingBag /> Logout</Link>
          
          </li>
      </ul>
    </div>
  );
    
  
  
}

export default SideBar
