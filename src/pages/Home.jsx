import React, { useEffect, useState } from "react";
import api from "../api/apiConfiguration";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";
// Icons - Ensure npm install @mui/icons-material is run first
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';

export default function Home() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);

    // Fetching products from your Spring Boot backend
    api
      .get("/products/getprod")
      .then((res) => setProducts(res.data))
      .catch(() => console.log("Product fetch failed - check backend port 8090"));

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Box sx={styles.page}>
      <div style={styles.gradientMesh} />
      <div style={{ ...styles.orb, ...styles.orbOne }} />
      <div style={{ ...styles.orb, ...styles.orbTwo }} />

      {/* NAVBAR */}
      <header
        style={{
          ...styles.navbar,
          ...(scrolled ? styles.navbarScrolled : {}),
        }}
      >
        <span style={styles.logo}>NEOX</span>
      </header>

      {/* HERO SECTION - EDGE TO EDGE */}
      <Box component="section" sx={styles.hero}>
        <Typography variant="h1" sx={styles.title}>
          Shopping,
          <br />
          <span style={styles.titleAccent}>Re-imagined</span>
        </Typography>
        <Typography sx={styles.subtitle}>
          A next-generation ecommerce platform where design, culture, and
          commerce merge into one seamless experience.
        </Typography>
        <Button 
          variant="contained" 
          sx={{...styles.buyButton, px: 8, py: 2, mt: 5}} 
          onClick={() => navigate("/login")}
        >
          Explore Collection
        </Button>
      </Box>

      {/* PHILOSOPHY SECTION */}
      <Box component="section" sx={styles.philosophy}>
        <Typography variant="h4" sx={{ fontWeight: 300, maxWidth: "900px" }}>
          We are not a marketplace. We are a digital destination built for taste, emotion, and modern life.
        </Typography>
      </Box>

      {/* PRODUCTS SECTION */}
      <Box component="section" sx={styles.productsSection}>
        <Container maxWidth="xl"> {/* XL allows for wider screen usage */}
          <Typography variant="h4" sx={styles.productsTitle}>
            Featured Selection
          </Typography>

          <Grid container spacing={4} justifyContent="center">
            {products.map((p) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                <Card sx={styles.productCard}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {p.name}
                    </Typography>
                    <Typography sx={{ mb: 3, color: "rgba(255,255,255,0.6)" }}>
                      Premium Quality
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "#fff", mb: 3 }}>
                      ₹ {p.price}
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={styles.buyButton}
                      onClick={() => navigate("/login")}
                    >
                      Buy Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FOOTER */}
      <Box component="footer" sx={styles.footer}>
        <Typography variant="body2">© 2026 NEOX</Typography>
        <Typography variant="body2" sx={{ opacity: 0.6 }}>
          Asansol Engineering College • 3rd Year Capstone
        </Typography>
      </Box>
    </Box>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "90vw",
    position: "relative",
    overflowX: "hidden",
    color: "#fff",
    background: "#020202",
    display: "flex",
    flexDirection: "column",
  },

  gradientMesh: {
    position: "fixed", // Fixed keeps it full screen while scrolling
    inset: 0,
    background: `
      radial-gradient(circle at 10% 10%, rgba(168,85,247,0.15), transparent 40%),
      radial-gradient(circle at 90% 90%, rgba(236,72,153,0.15), transparent 40%)
    `,
    zIndex: 0,
  },

  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: "90px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(20px)",
    background: "rgba(0,0,0,0.4)",
    zIndex: 100,
    transition: "all 0.4s ease",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },

  logo: {
    fontWeight: 900,
    fontSize: "1.5rem",
    letterSpacing: "0.4em",
    textTransform: "uppercase",
  },

  hero: {
    height: "100vh", // Force hero to take exactly full screen height
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    position: "relative",
    zIndex: 2,
    px: 3,
  },

  title: {
    fontSize: "clamp(3.5rem, 10vw, 8rem)",
    fontWeight: 900,
    lineHeight: 0.9,
    letterSpacing: "-0.02em",
  },

  titleAccent: {
    background: "linear-gradient(90deg,#a855f7,#ec4899,#0ea5e9)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    maxWidth: "800px",
    mt: 4,
    color: "rgba(255,255,255,0.7)",
    fontSize: "1.25rem",
    lineHeight: 1.6,
  },

  philosophy: {
    py: 20,
    width: "100%",
    background: "rgba(255,255,255,0.02)",
    display: "flex",
    justifyContent: "center",
    textAlign: "center",
    px: 4,
  },

  productsSection: {
    py: 15,
    width: "100%",
    zIndex: 2,
  },

  productsTitle: {
    textAlign: "center",
    mb: 10,
    fontSize: "3rem",
    fontWeight: 800,
    letterSpacing: "-0.03em",
  },

  productCard: {
    background: "rgba(255,255,255,0.03)",
    backdropFilter: "blur(20px)",
    borderRadius: "32px",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.08)",
    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:hover": {
      transform: "scale(1.03) translateY(-10px)",
      background: "rgba(255,255,255,0.07)",
      borderColor: "rgba(168,85,247,0.4)",
    },
  },

  buyButton: {
    background: "linear-gradient(90deg,#a855f7,#ec4899)",
    fontWeight: 800,
    borderRadius: "16px",
    textTransform: "none",
    fontSize: "1.1rem",
    boxShadow: "0 10px 30px rgba(168,85,247,0.3)",
  },

  footer: {
    py: 6,
    px: "8vw",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid rgba(255,255,255,0.05)",
    zIndex: 2,
  },

  orb: {
    position: "absolute",
    borderRadius: "50%",
    filter: "blur(150px)",
    opacity: 0.3,
  },

  orbOne: {
    width: "800px",
    height: "800px",
    background: "#a855f7",
    top: "-10%",
    left: "-10%",
  },

  orbTwo: {
    width: "900px",
    height: "900px",
    background: "#ec4899",
    bottom: "-15%",
    right: "-15%",
  },
};