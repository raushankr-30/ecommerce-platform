import { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import api from "../api/apiConfiguration";
function UpdateProduct() {
  const [form, setForm] = useState({
    id: "",
    name: "",
    price: 0,
  });
  const UpdateProduct = async () => {
    try {
      await api.put(`/products/update/${form.id}`, form);
      alert("Product Updated Successfully!");
    } catch (err) {
      alert("Admin access only!");
    }
  };

  

  return (
    <Card sx={{ p: 4, width: 380, m: "auto", mt: 8 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Update Product
      </Typography>

      <TextField
        label="id"
        fullWidth
        margin="normal"
        onChange={(e) => setForm({ ...form, id: e.target.value })}
      />
      <TextField
        label="name"
        fullWidth
        margin="normal"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <TextField
        label="price"
        type="float"
        fullWidth
        margin="normal"
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={UpdateProduct}
      >
        Update
      </Button>
    </Card>
  );
}
export default UpdateProduct;
