import { Button, Card } from "@mui/material"
import {Link, useNavigate} from "react-router-dom"
import api from "../api/apiConfiguration";
function AdminDashboard()

{     const navigate =useNavigate();
      const logout = async () => {
       try{
        await api.post("/users/logout");
        navigate("/login");
        alert("Logout successfully");
       } catch(err){
        alert("logout failed");
       }
  };
    return (
        <Card sx={{ p: 4, width: 380, m: "auto", mt: 8 }}>
          

     <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        component={Link} to="/addproduct">
        AddProduct
      </Button>
      
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        component={Link} to="/viewproduct">
        ViewProduct
      </Button>
      
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}component={Link} to="/vieworder">
        ViewOrder
      </Button>
      
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
            onClick={logout}>
        Logout
      </Button>

        </Card>
    )
}
export default AdminDashboard;