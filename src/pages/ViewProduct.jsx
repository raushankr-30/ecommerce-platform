import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";
import { useState, useEffect } from "react";
import api from "../api/apiConfiguration";
import { Link } from "react-router-dom";

function ViewProduct() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products/getprod").then((res) => setProducts(res.data));
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    api
      .delete(`/products/delete/${id}`)
      .then(() => {
        setProducts((prev) => prev.filter((product) => product.id !== id));
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Price</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.id}</TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>₹ {p.price}</TableCell>
              <TableCell align="center">
                <Button
                  size="small"
                  variant="outlined"
                  component={Link}
                  to="/updateproduct"
                >
                  Update
                </Button>
                <Button
                  size="small"
                  color="error"
                  sx={{ ml: 1 }}
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
export default ViewProduct;
