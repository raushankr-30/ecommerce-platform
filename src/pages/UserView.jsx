import { useEffect, useState } from "react";
import api from "../api/apiConfiguration";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
} from "@mui/material";
function UserView() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get("/products/getprod")
      .then((res) => setProducts(res.data))
      .catch(() => alert("Login required"));
  }, []);

  const buyNow = (product) => {
    api
      .post("/orders/addorder", null, {
        params: {
          prodId: product.id,
          qty: 1,
        }
      })
      .then(() => {
        alert("Order placed successfully!");
      })
      .catch((err) => {
        alert(err.response?.data?.message || "Please login first!");
      });
  };
  return (
    <Container sx={{ mt: 8 }}>
      <Typography variant="h5" gutterBottom>
        Products List
      </Typography>

      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Typography variant="h6">{p.name}</Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Price: ₹{p.price}
                </Typography>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() => buyNow(p)}
                >
                  Buy Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
export default UserView;
