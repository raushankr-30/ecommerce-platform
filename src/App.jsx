import "./App.css";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import AddProduct from "./pages/AddProduct";
import ViewProduct from "./pages/ViewProduct";
import Home from "./pages/Home";
import UserView from "./pages/UserView";
import ViewOrder from "./pages/ViewOrder";
import UpdateProduct from "./pages/UpdateProduct";


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<AdminDashboard />}></Route>
        <Route path="/addproduct" element={<AddProduct />}></Route>
        <Route path="/viewproduct" element={<ViewProduct/>}></Route>
        <Route path="/userview" element={<UserView/>}></Route>
        <Route path="/vieworder" element={<ViewOrder/>}></Route>
        <Route path="/updateproduct" element={<UpdateProduct/>}></Route>
        
        
        

      </Routes>
      <Navbar />
    </>
  );
}

export default App;
