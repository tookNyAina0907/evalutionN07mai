import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./page/Home";
import About from "./page/About";
import Contact from "./page/Contact";
import Categorie from "./page/Categorie/Categorie";
import Navbar from "./components/Navbar";
import AllProducts from "./page/Product/Allproduct";
import FicheProduct from "./page/Product/FicheProduct";
import Login from "./page/Customer/Login";
import Register from "./page/Customer/Register";
import Cart from "./page/cart/Cart";
import Checkout from "./page/checkout/Checkout";
import Order from "./page/checkout/Order";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Categorie" element={<Categorie />} />
        <Route path="/categories/:id" element={<AllProducts />} />
        <Route path="/fiche-product/:id" element={<FicheProduct />} />
        <Route path="/panier" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/commandes" element={<Order />} />

        <Route path="/admim-login"
      </Routes>
    </BrowserRouter>
  );
}

export default App;