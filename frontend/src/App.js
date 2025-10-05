import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Box } from "@mui/material";

import Sidebar from "./components/Sidebar";
import GetStarted from "./pages/GetStarted";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Backtesting from "./pages/Backtesting";
import Ai from "./pages/Ai";
import News from "./pages/News";
import MarketStats from "./pages/MarketStats";

function App() {
  const [selectedMenu, setSelectedMenu] = useState("Dashboard");

  // Wrapper for pages with sidebar
  const Layout = ({ children }) => (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar selected={selectedMenu} setSelected={setSelectedMenu} />
      <Box sx={{ flex: 1, p: 4, bgcolor: "#0a0e27" }}>{children}</Box>
    </Box>
  );

  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<GetStarted />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Pages with Sidebar */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
        <Route
          path="/backtesting"
          element={
            <Layout>
              <Backtesting />
            </Layout>
          }
        />
         <Route
          path="/ai-insights"
          element={
            <Layout>
              <Ai />
            </Layout>
          }
        />
        <Route
          path="/news"
          element={
            <Layout>
              <News />
            </Layout>
          }
        />
        <Route
          path="/market-stats"
          element={
            <Layout>
              <MarketStats />
            </Layout>
          }
        />

        {/* Redirect unknown routes to dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
