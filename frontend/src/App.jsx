import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Layout from "./pages/layout";
import Dashboard from "./pages/dashboard";
import CreateRequest from "./pages/createRequest";
import Myrequest from "./pages/myRequest";
import Manager from "./pages/manager";
import Managerboard from "./pages/managerboard";
import ManagerHistory from "./pages/managerHistory";
import ManagerAnalytics from "./pages/managerAnalytics";
import Admin from "./pages/admin";
import Adminboard from "./pages/adminboard";
import AdminQueues from "./pages/adminQueues";
import AdminAudit from "./pages/adminAudit";

const App = () => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser")) || null;
    } catch {
      return null;
    }
  });

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Routes */}
        <Route path="/" element={<Login setCurrentUser={setCurrentUser} />} />
        <Route path="/signup" element={<Signup />} />

        {/* User / Employee Layout & Pages */}
        <Route path="/layout" element={<Layout currentUser={currentUser} />}>
          <Route index element={<Dashboard currentUser={currentUser} />} />
          <Route path="request" element={<CreateRequest currentUser={currentUser} />} />
          <Route path="recent" element={<Myrequest currentUser={currentUser} />} />
        </Route>

        {/* Manager Layout & Pages with Sidebar Links */}
        <Route path="/manager" element={<Manager currentUser={currentUser} />}>
          <Route index element={<Managerboard currentUser={currentUser} />} />
          <Route path="history" element={<ManagerHistory currentUser={currentUser} />} />
          <Route path="analytics" element={<ManagerAnalytics currentUser={currentUser} />} />
        </Route>

        {/* Admin Layout & Pages with Sidebar Links */}
        <Route path="/admin" element={<Admin currentUser={currentUser} />}>
          <Route index element={<Adminboard currentUser={currentUser} />} />
          <Route path="queues" element={<AdminQueues currentUser={currentUser} />} />
          <Route path="audit" element={<AdminAudit currentUser={currentUser} />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
