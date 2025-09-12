import React, { useEffect, useState } from "react";
import logo from "./logo.png";
import logo2 from "./logo2.png";
import userPic from "../components/Images/user.jpg"; 


const Navbar2 = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const logoToShow = theme === "coffee" ? logo2 : logo;

  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md shadow-xl border-b border-base-content/10 py-4 px-6">
      {/* Left: Logo + Title */}
      <div className="flex-1">
        <a
          className="btn btn-ghost text-2xl flex items-center"
          onClick={() => window.location.reload()}
          style={{ cursor: "pointer" }}
        >
          <img src={logoToShow} alt="PrepMate Logo" className="w-10 h-12 mr-3" />
          PrepMate
        </a>
      </div>

      {/* Right: Theme Selector + User Avatar */}
      <div className="flex items-center gap-4">
        {/* Theme Selector */}
        <select
          className="select select-bordered select-sm"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="coffee">Coffee</option>
        </select>

        {/* User Avatar */}
        <div className="avatar">
          <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img src={userPic} alt="User" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar2;
