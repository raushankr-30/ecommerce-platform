import { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import api from "../api/apiConfiguration";
function Register() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    phone: 0,
    role: "user",
  });
  const Signup = async () => {
    try {
      await api.post("/users/reg", form);
      alert("Registered!!!");
    } catch (err) {
      alert("Issue try again!");
    }
  };

  return (
    <Card sx={{ p: 4, width: 380, m: "auto", mt: 8 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Register
      </Typography>

      <TextField
        label="Name"
        fullWidth
        margin="normal"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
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

      <TextField
        label="Phone no "
        fullWidth
        margin="normal"
        value={form.phno}
        onChange={(e) => setForm({ ...form, phno: e.target.value })}
      />

      <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={Signup}>
        Register
      </Button>
    </Card>
  );
}
export default Register;
