import React from "react";
import logo from "../assets/images/Logo.png";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-yellow-800 p-4 flex justify-between items-center">
      <div className="flex items-center ml-10">
        {/* Logo */}
        <img src={logo} alt="Logo" className="h-8 w-8 mr-2" />

        {/* Brand Text */}
        <NavLink to="/" className="text-white hover:text-yellow-700">
            BoonHome ThaiSpa
          </NavLink>
      </div>

      <ul className="flex space-x-4 mr-10">
        <li>
          <NavLink to="/about" className="text-white hover:text-yellow-700">
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/product" className="text-white hover:text-yellow-700">
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="text-white hover:text-yellow-700">
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
