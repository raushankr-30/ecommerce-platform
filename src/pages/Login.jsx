import { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/apiConfiguration";

function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/users/login", form);

      const role = res.data.role; // admin / user

      alert("Login Successful");

      if (role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/userview");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Invalid Credentials");
    }
  };

  return (
    <Card sx={{ p: 4, width: 380, m: "auto", mt: 8 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Login
      </Typography>

      <TextField
        label="Username"
        fullWidth
        margin="normal"
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={login}>
        Login
      </Button>
    </Card>
  );
}
export default Login;
