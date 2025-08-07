import React from "react";
import "../Navbar/Navbar.css";
import { useState } from "react";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="profile">
        <img src="" alt="" />
      </div>
      <div className="options">
        <select>
          <option value="Mthes">Mthes</option>
          <option value="Phy">Phy</option>
          <option value="Chem">Chem</option>
        </select>
      </div>
    </div>
  );
};

export default Navbar;
