import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Landing        from "./components/Landing";
import Login          from "./components/Login";
import CategorySelect from "./components/CategorySelect";
import Learn          from "./components/Learn";
import Admin          from "./components/Admin";
import Dashboard      from "./components/Dashboard";
import DrillCategory  from "./components/DrillCategory";
import DrillList      from "./components/DrillList";
import Drill          from "./components/Drill";
import Result         from "./components/Result";
import Navbar         from "./components/Navbar";

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        {/* Public */}
        <Route path="/"            element={<Landing />} />
        <Route path="/login/:role" element={<Login onLogin={handleLogin} />} />

        {/* Student — Learning category selection */}
        <Route path="/student"                        element={<CategorySelect user={user} />} />

        {/* Student — Modules for a chosen learning category */}
        <Route path="/student/category/:category"     element={<Learn user={user} />} />

        {/* Student — Dashboard */}
        <Route path="/student/dashboard"              element={<Dashboard user={user} />} />

        {/* Student — Drill category selection */}
        <Route path="/student/drills"                 element={<DrillCategory user={user} />} />

        {/* Student — Drill list for a chosen category */}
        <Route path="/student/drill-category/:category" element={<DrillList />} />

        {/* Student — The actual drill e.g. /student/drill/earthquake */}
        <Route path="/student/drill/:module"          element={<Drill />} />

        {/* Student — Results */}
        <Route path="/student/result"                 element={<Result />} />

        {/* Admin */}
        <Route path="/admin"                          element={<Admin user={user} />} />
      </Routes>
    </>
  );
}

export default App;
