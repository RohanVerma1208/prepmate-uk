import React, { useState, useEffect } from "react";
import Navbar2 from "../components/Navbar2.jsx";
import {
  Home,
  Globe,
  Glasses,
  FileCode,
  FileText,
  Calendar as CalendarIcon,
  Trophy,
  List,
  User,
  LogOut,
} from "lucide-react";

// Sidebar items
const sidebarItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard" },
  { icon: Globe, label: "Portfolio", href: "/portfolio" },
  { icon: Glasses, label: "Explore Sheets", href: "/exploresheets" },
  { icon: FileCode, label: "My Sheets", href: "/mysheets" },
  { icon: FileText, label: "Notes", href: "/notes" },
  { icon: CalendarIcon, label: "Upcoming Contests", href: "/contests" },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard" },
  { icon: List, label: "Feedback", href: "/feedback" },
];

const bottomItems = [
  { icon: User, label: "Edit Profile", href: "/profile" },
  { icon: LogOut, label: "Logout", href: "/", color: "text-red-500" },
];

const GeneralPage = ({ title = "Page Title", children }) => {
  const [theme, setTheme] = useState("light");
  const [isCoffee, setIsCoffee] = useState(false);

  // Detect theme from <html data-theme="">
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      setTheme(currentTheme || "light");
      setIsCoffee(currentTheme === "coffee");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const initialTheme = document.documentElement.getAttribute("data-theme");
    setTheme(initialTheme || "light");
    setIsCoffee(initialTheme === "coffee");

    return () => observer.disconnect();
  }, []);

  const getTextClasses = () =>
    isCoffee ? "text-white" : theme === "dark" ? "text-gray-300" : "text-gray-700";

  return (
    <div
      className={`min-h-screen flex ${
        isCoffee
          ? "bg-base-100 text-base-content"
          : theme === "dark"
          ? "bg-gray-900"
          : "bg-white"
      }`}
    >
      {/* Sidebar */}
      <aside
        className={`w-20 shadow-md flex flex-col items-center py-6 space-y-6 h-screen sticky top-0 ${
          isCoffee
            ? "bg-base-100 text-base-content"
            : theme === "dark"
            ? "bg-gray-800"
            : "bg-white"
        }`}
      >
        {sidebarItems.map(({ icon: Icon, label, href, color }, idx) => (
          <a
            key={idx}
            href={href}
            className={`p-3 rounded-lg relative group ${color || ""} ${
              isCoffee
                ? "hover:bg-base-200 text-base-content"
                : "hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <Icon size={24} />
            <span
              className={`absolute left-16 top-1/2 -translate-y-1/2 text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 whitespace-nowrap ${
                isCoffee
                  ? "bg-base-300 text-base-content"
                  : "bg-black text-white"
              }`}
            >
              {label}
            </span>
          </a>
        ))}
        <div className="flex-1"></div>
        {bottomItems.map(({ icon: Icon, label, href, color }, idx) => (
          <a
            key={idx}
            href={href}
            className={`p-3 rounded-lg relative group ${color || ""} ${
              isCoffee
                ? "hover:bg-base-200 text-base-content"
                : "hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <Icon size={24} />
            <span
              className={`absolute left-16 top-1/2 -translate-y-1/2 text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 whitespace-nowrap ${
                isCoffee
                  ? "bg-base-300 text-base-content"
                  : "bg-black text-white"
              }`}
            >
              {label}
            </span>
          </a>
        ))}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Navbar2 />
        <main className="flex-1 px-6 py-10 overflow-y-auto">
          <div
            className={`rounded-2xl shadow p-8 ${
              isCoffee
                ? "bg-base-200 text-base-content hover:bg-base-300"
                : theme === "dark"
                ? "bg-gray-800"
                : "bg-white"
            }`}
          >
            <h1 className="text-3xl font-bold mb-4">{title}</h1>
            <div className={getTextClasses()}>{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GeneralPage;
