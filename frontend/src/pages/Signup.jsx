import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  IconButton,
  InputAdornment,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Email, Lock, Person, Visibility, VisibilityOff } from "@mui/icons-material";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url('https://i.pinimg.com/736x/fd/09/94/fd099408f7d2823899b828cda6a13dc9.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          zIndex: 0,
        },
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <Paper
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0, 0, 0, 0.5)",
            bgcolor: "rgba(10, 25, 41, 0.9)",
            height: { md: "80vh", xs: "auto" },
          }}
        >
          {/* Left: Signup Form */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              p: { xs: 3, md: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              bgcolor: "rgba(15, 25, 50, 0.95)",
            }}
          >
            <Typography
              variant="h4"
              align="center"
              sx={{
                color: "#42a5f5",
                fontWeight: "bold",
                mb: 4,
                textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              Create Your Account
            </Typography>

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                name="username"
                label="Username"
                variant="outlined"
                margin="normal"
                value={form.username}
                onChange={handleChange}
                InputLabelProps={{ style: { color: "#42a5f5" } }}
                InputProps={{
                  style: { color: "#fff" },
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: "#42a5f5" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "rgba(66, 165, 245, 0.3)" },
                    "&:hover fieldset": { borderColor: "#42a5f5" },
                  },
                }}
              />

              <TextField
                fullWidth
                name="email"
                label="Email"
                variant="outlined"
                margin="normal"
                value={form.email}
                onChange={handleChange}
                InputLabelProps={{ style: { color: "#42a5f5" } }}
                InputProps={{
                  style: { color: "#fff" },
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: "#42a5f5" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "rgba(66, 165, 245, 0.3)" },
                    "&:hover fieldset": { borderColor: "#42a5f5" },
                  },
                }}
              />

              <TextField
                fullWidth
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                variant="outlined"
                margin="normal"
                value={form.password}
                onChange={handleChange}
                InputLabelProps={{ style: { color: "#42a5f5" } }}
                InputProps={{
                  style: { color: "#fff" },
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: "#42a5f5" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{ color: "#42a5f5" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "rgba(66, 165, 245, 0.3)" },
                    "&:hover fieldset": { borderColor: "#42a5f5" },
                  },
                }}
              />

              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  mt: 4,
                  mb: 2,
                  background:
                    "linear-gradient(45deg, #42a5f5 30%, #2196f3 90%)",
                  height: "48px",
                  textTransform: "none",
                  fontSize: "16px",
                  fontWeight: "bold",
                  "&:hover": {
                    background:
                      "linear-gradient(45deg, #2196f3 30%, #1976d2 90%)",
                  },
                }}
              >
                Sign Up
              </Button>
            </form>

            <Typography
              align="center"
              sx={{
                mt: 2,
                cursor: "pointer",
                color: "#42a5f5",
                "&:hover": { color: "#90caf9" },
                transition: "color 0.3s ease",
              }}
              onClick={() => navigate("/login")}
            >
              Already have an account? Login
            </Typography>
          </Grid>

          {/* Right: Logo + Name */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              flex: 1,
              position: "relative",
              backgroundColor: "rgba(13, 40, 66, 0.9)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              p: { xs: 3, md: 5 },
            }}
          >
            <Box
              component="img"
              src="https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg"
              alt="Crypto Logo"
              sx={{
                width: "100%",
                height: "100%",
                maxWidth: "350px",
                maxHeight: "350px",
                objectFit: "cover",
                borderRadius: "16px",
                boxShadow: "0 0 40px rgba(66, 165, 245, 0.5)",
              }}
            />

            <Typography
              variant="h4"
              sx={{
                mt: 3,
                color: "#42a5f5",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              Crypto Gen AI Agent
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#bbdefb",
                textAlign: "center",
                mt: 1,
                maxWidth: 300,
              }}
            >
              Smart Insights. Smarter Trades. AI-powered Crypto Analysis.
            </Typography>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default Signup;
