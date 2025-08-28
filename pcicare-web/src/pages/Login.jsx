import { useState } from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom"; // ✅ import navigate hook
import PCICLogo from "../assets/PCICLogo.png"; // ✅ Import logo here

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const theme = useTheme();
  const navigate = useNavigate(); // ✅ initialize navigation

  // ✅ handle login function
  const handleLogin = () => {
    if (email && password) {
      // later: call Django backend to validate
      navigate("/overview"); // ✅ redirect to dashboard page
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        backgroundColor: "background.default",
        overflow: "hidden",
        margin: 0,
        padding: 0,
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      {/* Left side - Logo and Company Info */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          px: 4,
          position: "relative",
        }}
      >
        {/* Centered Logo */}
        <Box
          component="img"
          src={PCICLogo}
          alt="PCIC Logo"
          sx={{
            width: { xs: 200, sm: 300, md: 400 },
            height: "auto",
            objectFit: "contain",
            mb: 3,
          }}
        />

        {/* Bottom-aligned Text */}
        <Typography
          variant="h6"
          color="primary.main"
          sx={{
            fontWeight: "normal",
            position: "absolute",
            bottom: 32,
            left: 0,
            right: 0,
            textAlign: "center",
          }}
        >
          Philippine Crop Insurance Corporation
        </Typography>
      </Box>

      {/* Right side - Login Form */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: 4,
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: 4,
            width: "100%",
            maxWidth: 600,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            align="left"
            color="primary.main"
            sx={{
              fontWeight: "900",
              mb: 2,
            }}
          >
            LOGIN
          </Typography>

          <Box sx={{ mb: 4, textAlign: "left" }}>
            <Typography
              variant="body3"
              color="text.secondary"
              component="span"
              sx={{ fontWeight: "bold" }}
            >
              Welcome back!{" "}
            </Typography>
            <Typography variant="body3" color="text.secondary" component="span">
              Please login to your account.
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <TextField
              label="Username"
              variant="outlined"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1, display: "flex", alignItems: "center" }}>
                    <span role="img" aria-label="user">
                      👤
                    </span>
                  </Box>
                ),
              }}
            />

            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1, display: "flex", alignItems: "center" }}>
                    <span role="img" aria-label="lock">
                      🔒
                    </span>
                  </Box>
                ),
              }}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleLogin} // ✅ updated to use local function
                sx={{
                  mt: 2,
                  py: 1.5,
                  maxWidth: 150,
                  maxHeight: 50,
                  fontSize: "0.8rem",
                }}
              >
                Login Now
                <LoginIcon sx={{ ml: 1 }} />
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
