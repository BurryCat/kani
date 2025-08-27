// src/pages/Error404.jsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import PCICLogo from "../assets/PCICLogo.png"; // ✅ adjust relative path if needed

export default function Error404() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",       // center vertically
        justifyContent: "center",   // center horizontally
        minHeight: "100vh",         // full height
        width: "100vw",             // full width
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Logo */}
        <Box sx={{ mb: 4 }}>
          <img
            src={PCICLogo}
            alt="PCIC Logo"
            style={{ width: "200px", height: "auto" }}
          />
        </Box>

        {/* 404 Title */}
        <Typography
          variant="h2"
          component="h1"
          fontWeight="bold"
          gutterBottom
          sx={{ fontSize: { xs: "3rem", md: "4rem" } }}
        >
          404
        </Typography>

        {/* Subtitle */}
        <Typography variant="h6" gutterBottom>
          UH OH! You're lost.
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{ mb: 4, maxWidth: "420px", color: "text.secondary" }}
        >
          The page you are looking for does not exist.
          But you can click the button below to go back to the homepage.
        </Typography>

        {/* Home Button */}
        <Button
          variant="contained"
          color="success"
          onClick={() => navigate("/overview")}
          sx={{
            px: 5,
            py: 1.2,
            borderRadius: "25px",
            textTransform: "uppercase",
            fontWeight: "bold",
          }}
        >
          Home
        </Button>
      </Box>
    </Box>
  );
}
