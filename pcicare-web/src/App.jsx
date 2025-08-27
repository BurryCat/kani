import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Box } from "@mui/material";

// Pages
import LoginPage from "./pages/Login.jsx";
import DashboardPage from "./pages/Dashboard_V2.jsx"; // acts as Overview
import ApplicationsPage from "./pages/Applications.jsx";
import ErrorPage from "./pages/Error404.jsx";

const theme = createTheme({
  palette: {
    primary: { main: "#2E7D32" },
    background: { default: "#f5f5f5" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { margin: 0, padding: 0 },
        html: { margin: 0, padding: 0 },
        "*": { boxSizing: "border-box" },
      },
    },
  },
});

function App() {
  const [selectedItem, setSelectedItem] = useState("overview");

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex" }}>
        <Routes>
          {/* Default route redirects to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Auth routes */}
          <Route path="/login" element={<LoginPage />} />

          {/* Dashboard + sidebar pages */}
          <Route path="/overview" element={<DashboardPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />

          {/* 404 route */}
          <Route path="/*" element={<ErrorPage/>}  />
        </Routes>
      </Box>
    </ThemeProvider>
  );
}

export default App;
