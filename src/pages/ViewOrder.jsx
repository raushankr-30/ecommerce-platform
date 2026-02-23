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
function ViewOrder() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/vieworder").then((res) => setOrders(res.data));
  }, []);

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Order Date</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell>Product ID</TableCell>
            <TableCell>User ID</TableCell>
            
          </TableRow>
        </TableHead>

        <TableBody>
          {orders.map((o) => (
            <TableRow key={o.id}>
              <TableCell>{o.id}</TableCell>
              <TableCell>{o.orderDate}</TableCell>
              <TableCell> {o.quantity}</TableCell>
              <TableCell> {o.product.id}</TableCell>
              <TableCell> {o.user.name}</TableCell>
              
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
export default ViewOrder;
