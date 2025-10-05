import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  Avatar,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BarChartIcon from "@mui/icons-material/BarChart";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ArticleIcon from "@mui/icons-material/Article";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Backtesting Tool", icon: <BarChartIcon />, path: "/backtesting" },
    { text: "AI Insights", icon: <SmartToyIcon />, path: "/ai-insights" },
    { text: "News", icon: <ArticleIcon />, path: "/news" },
    { text: "Market Stats", icon: <ShowChartIcon />, path: "/market-stats" },
  ];

  const bottomItems = [
    { text: "User Profile", icon: <AccountCircleIcon />, path: "/profile" },
    { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 260,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 260,
          boxSizing: "border-box",
          bgcolor: "rgba(6, 16, 35, 0.95)",
          color: "#fff",
          backdropFilter: "blur(10px)",
          borderRight: "1px solid rgba(66, 165, 245, 0.2)",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
      }}
    >
      <Box>
        {/* Logo & Name */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            py: 3,
            gap: 2,
          }}
        >
          <Avatar
            src="https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg"
            sx={{ width: 48, height: 48 }}
          />
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", color: "#42a5f5" }}
          >
            CryptoTradeMate
          </Typography>
        </Box>

        <Divider sx={{ bgcolor: "rgba(66, 165, 245, 0.3)" }} />

        {/* Main Menu Items */}
        <List sx={{ mt: 2 }}>
          {menuItems.map((item, index) => {
            const selected = location.pathname === item.path;
            return (
              <ListItemButton
                key={index}
                selected={selected}
                onClick={() => navigate(item.path)}
                sx={{
                  mb: 1,
                  borderRadius: 2,
                  padding: "12px 16px",
                  "&.Mui-selected": {
                    bgcolor: "rgba(0, 255, 255, 0.2)",
                    "&:hover": { bgcolor: "rgba(0, 255, 255, 0.3)" },
                  },
                  "&:hover": {
                    bgcolor: "rgba(0, 255, 255, 0.1)",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "#42a5f5" }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      {/* Bottom Menu Items: User + Settings */}
      <List sx={{ mt: 2 }}>
        {bottomItems.map((item, index) => {
          const selected = location.pathname === item.path;
          return (
            <ListItemButton
              key={index}
              selected={selected}
              onClick={() => navigate(item.path)}
              sx={{
                mb: 1,
                borderRadius: 2,
                padding: "12px 16px",
                "&.Mui-selected": {
                  bgcolor: "rgba(0, 255, 255, 0.2)",
                  "&:hover": { bgcolor: "rgba(0, 255, 255, 0.3)" },
                },
                "&:hover": {
                  bgcolor: "rgba(0, 255, 255, 0.1)",
                },
              }}
            >
              <ListItemIcon sx={{ color: "#42a5f5" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
};

export default Sidebar;
