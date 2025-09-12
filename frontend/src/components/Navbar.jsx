import React, { useEffect, useState } from "react";
import logo from "./logo.png";
import logo2 from "./logo2.png";

const Navbar = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const logoToShow = theme === "coffee" ? logo2 : logo;

  const handleScrollTo = (id) => {
    const isHome = window.location.pathname === "/";
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md shadow-xl border-b border-base-content/10 py-5 px-6 text-lg">
      <div className="flex-1">
        <a className="btn btn-ghost text-2xl flex items-center" onClick={() => window.location.reload()} style={{ cursor: "pointer" }}>
          <img src={logoToShow} alt="PrepMate Logo" className="w-10 h-12 mr-3" /> PrepMate
        </a>
      </div>

      <div className="flex-none gap-6 items-center">
        <ul className="menu menu-horizontal px-1 text-lg">
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); handleScrollTo("home-section"); }}>Home</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); handleScrollTo("features-section"); }}>Features</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); handleScrollTo("faq-section"); }}>FAQ</a>
          </li>
          <li><a href="/Login">Login/Signup</a></li>
        </ul>

        <select className="select select-bordered select-sm" value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="coffee">Coffee</option>
        </select>
      </div>
    </div>
  );
};

export default Navbar;
