"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Divider,
  Snackbar,
  Alert,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const login = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error();

      localStorage.setItem("token", data.token);
      setSnack({ open: true, message: "Login successful", severity: "success" });
      setTimeout(() => router.push("/dashboard"), 800);
    } catch {
      setSnack({ open: true, message: "Invalid credentials", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <Card sx={{ width: 380 }}>
        <CardContent>
          <Typography variant="h5" align="center" fontWeight="bold">
            Welcome Back
          </Typography>

          <Typography align="center" color="text.secondary" mb={2}>
            Sign in to continue
          </Typography>

          <TextField
            fullWidth
            label="Email"
            margin="normal"
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
            }}
          />

          <Box display="flex" justifyContent="space-between">
            <FormControlLabel control={<Checkbox />} label="Remember me" />
            <Typography variant="body2" sx={{ cursor: "pointer" }}>
              Forgot password?
            </Typography>
          </Box>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            onClick={login}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          <Divider sx={{ my: 2 }} />

          <Typography align="center" variant="body2">
            Don’t have an account?{" "}
            <span
              style={{ color: "#4f46e5", cursor: "pointer", fontWeight: 600 }}
              onClick={() => router.push("/signup")}
            >
              Sign up
            </span>
          </Typography>
        </CardContent>
      </Card>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
      >
        <Alert severity={snack.severity}>{snack.message}</Alert>
      </Snackbar>
    </Box>
  );
}
