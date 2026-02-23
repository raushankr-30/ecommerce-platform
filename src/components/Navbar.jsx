import { AppBar, Toolbar, Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div>
      <AppBar>
        <Toolbar>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/about">About</Button>
          <Box sx={{ marginLeft: "auto" }}>
            <Button color="inherit" component={Link} to="/login">
              Admin
            </Button>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
            <Button color="inherit" component={Link} to="/register">
              Register
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </div>
  );
}
export default Navbar;
