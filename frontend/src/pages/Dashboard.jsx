import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { motion, AnimatePresence } from "framer-motion";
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
  ExternalLink,
} from "lucide-react";
import { FaInstagram, FaTwitter, FaEnvelope } from "react-icons/fa";

// Sidebar items
const sidebarItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard" },
  { icon: Globe, label: "Portfolio", href: "/portfolio" },
  { icon: Glasses, label: "Explore Sheets", href: "/exploresheets" },
  { icon: FileCode, label: "My Sheets", href: "/mysheets" },
  { icon: FileText, label: "Notes", href: "/notes" },
  { icon: CalendarIcon, label: "Upcoming Contests", href: "/upcomming-contest" },
  { icon: Trophy, label: "Leaderboard", href: "/leaderboard" },
  { icon: List, label: "Feedback", href: "/feedback" },
];

const bottomItems = [
  { icon: User, label: "Edit Profile", href: "/editprofile" },
  { icon: LogOut, label: "Logout", href: "#", color: "text-red-500" },
];

// Fake API data for platforms
const siteStats = {
  LeetCode: {
    url: "https://leetcode.com",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
    total: 150,
    completed: 45,
    starred: 10,
  },
  Codeforces: {
    url: "https://codeforces.com",
    logo: "https://sta.codeforces.com/s/68750/images/codeforces-logo-with-telegram.png",
    total: 200,
    completed: 60,
    starred: 5,
  },
  GFG: {
    url: "https://geeksforgeeks.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/43/GeeksforGeeks.svg",
    total: 300,
    completed: 80,
    starred: 20,
  },
};

const DashboardWithCalendar = () => {
  const [theme, setTheme] = useState("light");
  const [isCoffee, setIsCoffee] = useState(false);
  const [view, setView] = useState("collapsed");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasksByDate, setTasksByDate] = useState({});
  const [newTask, setNewTask] = useState("");

  // Detect theme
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

  // Add task for specific date
  const handleAddTask = () => {
    if (!newTask.trim()) return;
    const dateKey = selectedDate.toDateString();
    setTasksByDate((prev) => ({
      ...prev,
      [dateKey]: [
        ...(prev[dateKey] || []),
        { id: Date.now(), title: newTask, done: false },
      ],
    }));
    setNewTask("");
  };

  // Toggle task done
  const toggleTask = (dateKey, taskId) => {
    setTasksByDate((prev) => ({
      ...prev,
      [dateKey]: prev[dateKey].map((t) =>
        t.id === taskId ? { ...t, done: !t.done } : t
      ),
    }));
  };

  // Check if all tasks on a date are done
  const isDateComplete = (date) => {
    const dateKey = date.toDateString();
    const tasks = tasksByDate[dateKey] || [];
    return tasks.length > 0 && tasks.every((t) => t.done);
  };

  const getTextClasses = () =>
    isCoffee ? "text-white" : theme === "dark" ? "text-gray-300" : "text-gray-700";

  const todayTasks = tasksByDate[new Date().toDateString()] || [];

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isCoffee
          ? "bg-base-100 text-base-content"
          : theme === "dark"
          ? "bg-gray-900"
          : "bg-white"
      }`}
    >
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`w-20 shadow-md flex flex-col items-center py-4 space-y-4 h-screen sticky top-0 ${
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
              className={`p-2 rounded-lg relative group ${color || ""} ${
                isCoffee
                  ? "hover:bg-base-200 text-base-content"
                  : "hover:bg-gray-100"
              }`}
            >
              <Icon size={20} />
              <span
                className={`absolute left-14 top-1/2 -translate-y-1/2 text-[10px] rounded px-2 py-0.5 opacity-0 group-hover:opacity-100 whitespace-nowrap ${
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
              className={`p-2 rounded-lg relative group ${color || ""} ${
                isCoffee
                  ? "hover:bg-base-200 text-base-content"
                  : "hover:bg-gray-100"
              }`}
            >
              <Icon size={20} />
              <span
                className={`absolute left-14 top-1/2 -translate-y-1/2 text-[10px] rounded px-2 py-0.5 opacity-0 group-hover:opacity-100 whitespace-nowrap ${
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

          <main className="flex-1 px-6 py-10 overflow-y-auto space-y-12">
            {/* Platform stats row */}
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b pb-2">Platform Stats</h2>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {Object.keys(siteStats).map((platform) => {
                  const { url, logo, total, completed, starred } =
                    siteStats[platform];
                  const percent = Math.round((completed / total) * 100);
                  return (
                    <motion.a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className={`rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer transition ${
                        isCoffee
                          ? "bg-base-200 hover:bg-base-300"
                          : theme === "dark"
                          ? "bg-gray-800 hover:bg-gray-700"
                          : "bg-white hover:bg-gray-50"
                      }`}
                    >
                      <img src={logo} alt={platform} className="h-12 mb-3" />
                      <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                        {platform} <ExternalLink size={14} />
                      </h3>
                      <p>Total: {total}</p>
                      <p>Completed: {completed}</p>
                      <p>Starred: {starred}</p>
                      <div className="w-full bg-gray-300 rounded-full h-2 mt-3">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <p className="text-xs mt-1">{percent}% solved</p>
                    </motion.a>
                  );
                })}
              </motion.div>
            </section>

            {/* Today’s tasks */}
            <section>
              <h2 className="text-2xl font-bold mb-6 border-b pb-2">Today’s Tasks</h2>
              {todayTasks.length === 0 ? (
                <p className={getTextClasses()}>No tasks for today 🎉</p>
              ) : (
                <ul className="space-y-2">
                  {todayTasks.map((task) => (
                    <li
                      key={task.id}
                      className={`flex items-center gap-2 p-3 rounded-lg shadow-sm ${
                        isCoffee
                          ? "bg-base-200 hover:bg-base-300"
                          : "bg-gray-100 dark:bg-gray-700"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() =>
                          toggleTask(new Date().toDateString(), task.id)
                        }
                      />
                      <span
                        className={`font-medium ${
                          task.done ? "line-through opacity-70" : ""
                        }`}
                      >
                        {task.title}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Calendar Section */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Dynamic Task Calendar</h3>
                {view !== "collapsed" && (
                  <button
                    onClick={() => setView("collapsed")}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Collapse
                  </button>
                )}
              </div>
              <AnimatePresence mode="wait">
                {view === "collapsed" && (
                  <motion.button
                    key="collapsed"
                    className="px-6 py-3 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600"
                    onClick={() => setView("month")}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    📅 Open Calendar
                  </motion.button>
                )}

                {view === "month" && (
                  <motion.div
                    key="month"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                  >
                    <Calendar
                      onClickDay={(date) => {
                        setSelectedDate(date);
                        setView("day");
                      }}
                      value={selectedDate}
                      className="mx-auto"
                      tileClassName={({ date }) =>
                        isDateComplete(date)
                          ? "bg-green-500 text-white rounded-lg"
                          : ""
                      }
                    />
                  </motion.div>
                )}

                {view === "day" && (
                  <motion.div
                    key="day"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    className="text-left"
                  >
                    <h4 className="text-lg font-semibold mb-2">
                      Tasks for {selectedDate.toDateString()}
                    </h4>
                    <ul className="space-y-2">
                      {(tasksByDate[selectedDate.toDateString()] || []).map(
                        (task) => (
                          <li
                            key={task.id}
                            className={`flex items-center gap-2 p-3 rounded-lg shadow-sm ${
                              isCoffee
                                ? "bg-base-200 hover:bg-base-300"
                                : "bg-gray-100 dark:bg-gray-700"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={task.done}
                              onChange={() =>
                                toggleTask(selectedDate.toDateString(), task.id)
                              }
                            />
                            <span
                              className={`font-medium ${
                                task.done ? "line-through opacity-70" : ""
                              }`}
                            >
                              {task.title}
                            </span>
                          </li>
                        )
                      )}
                    </ul>

                    {/* Add Task */}
                    <div className="mt-4 flex gap-2">
                      <input
                        type="text"
                        placeholder="New Task"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded-lg"
                      />
                      <button
                        onClick={handleAddTask}
                        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                      >
                        + Add
                      </button>
                    </div>

                    <button
                      onClick={() => setView("month")}
                      className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      🔙 Back to Month
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer
        className={`w-full px-6 py-10 mt-10 ${
          isCoffee
            ? "bg-yellow-900 text-white"
            : theme === "dark"
            ? "bg-gray-900 text-gray-300"
            : "bg-[#f9f9f9] text-gray-700"
        }`}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">About Us</h3>
            <p className="text-sm">
              PrepMate is your personalized productivity companion. We help
              students and professionals plan smarter, not harder.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Legal</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  Trademark
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Support</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  FAQs
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Stay Connected</h3>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2">
                <FaEnvelope />{" "}
                <a
                  href="mailto:support@prepmate.com"
                  className={`hover:underline ${getTextClasses()}`}
                >
                  support@prepmate.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaInstagram />{" "}
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  @prepmate
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaTwitter />{" "}
                <a href="#" className={`hover:underline ${getTextClasses()}`}>
                  @prepmate
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 text-center text-xs border-t pt-4 border-gray-400">
          © {new Date().getFullYear()} PrepMate. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default DashboardWithCalendar;
