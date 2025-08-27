import { useState } from "react";
import { Button, TextField, Container, Typography } from "@mui/material";
import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import LoginPage from "./pages/Login.jsx";
import DashboardPage from "./pages/Dashboard_V2.jsx";
import ApplicationsPage from "./pages/Applications.jsx";

const theme = createTheme({
  palette: {
    primary: { main: '#2E7D32' },
    background: { default: '#f5f5f5' }
  },
  components: {
    // Add global CSS reset
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
        },
        html: {
          margin: 0,
          padding: 0,
        },
        '*': {
          boxSizing: 'border-box',
        },
      },
    },
  },
});

function App() {
  const [name, setName] = useState("");

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/applications" element={<ApplicationsPage/>} />

        {/* Protected routes (just an example) */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* 404 route */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;