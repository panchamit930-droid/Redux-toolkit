import React from "react";
import "./Navbar.css"
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <ul>
        <li> <Link to={"/"} style={{textDecoration:"none" ,color:"wheat"}}>Home</Link> </li>
        <li><Link to={"/user"} style={{textDecoration:"none" ,color:"wheat"}}>Users</Link></li>
        <li><Link to={"/fruits"} style={{textDecoration:"none" ,color:"wheat"}}>Fruits</Link></li>
        <li><Link to={"/contact"} style={{textDecoration:"none" ,color:"wheat"}}>Contact</Link></li>
      </ul>
    </div>
  );
};

export default Navbar;
