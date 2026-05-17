// src/routes/router.jsx
import { createBrowserRouter } from "react-router-dom";

import Navbar from "../components/Navbar";

import Home from "./../page/Home";
import About from "./../page/About";
import Contact from "./../page/Contact";
import Categorie from "./../page/Categorie/Categorie";
import AllProducts from "./../page/Product/Allproduct";
import FicheProduct from "./../page/Product/FicheProduct";
import Login from "./../page/Customer/Login";
import Register from "./../page/Customer/Register";
import Cart from "./../page/cart/Cart";
import Checkout from "./../page/checkout/Checkout";
import Order from "./../page/checkout/Order";

import AdminLogin from "./../page/admin/AdminLogin";
import AdminSecure from "./../page/admin/AdminSecure";
import AdminAccueil from "../page/admin/AdminAccueil";
import AdminListCommande from "../page/admin/AdminListCommande";
import Whilist from "../page/whilist/Whilist";
// Composant pour afficher Navbar + page
const WithNavbar = ({ children }) => (
  <>
    <Navbar />
    {children}
  </>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <WithNavbar>
        <Login />
      </WithNavbar>
    ),
  },

  {
    path: "/register",
    element: (
      <WithNavbar>
        <Register />
      </WithNavbar>
    ),
  },

  {
    path: "/home",
    element: (
      <WithNavbar>
        <Home />
      </WithNavbar>
    ),
  },

  {
    path: "/about",
    element: (
      <WithNavbar>
        <About />
      </WithNavbar>
    ),
  },

  {
    path: "/contact",
    element: (
      <WithNavbar>
        <Contact />
      </WithNavbar>
    ),
  },

  {
    path: "/categorie",
    element: (
      <WithNavbar>
        <Categorie />
      </WithNavbar>
    ),
  },

  {
    path: "/categories/:id",
    element: (
      <WithNavbar>
        <AllProducts />
      </WithNavbar>
    ),
  },

  {
    path: "/fiche-product/:id",
    element: (
      <WithNavbar>
        <FicheProduct />
      </WithNavbar>
    ),
  },

  {
    path: "/panier",
    element: (
      <WithNavbar>
        <Cart />
      </WithNavbar>
    ),
  },

  {
    path: "/checkout",
    element: (
      <WithNavbar>
        <Checkout />
      </WithNavbar>
    ),
  },

  {
    path: "/commandes",
    element: (
      <WithNavbar>
        <Order />
      </WithNavbar>
    ),
  },

  {
    path: "/favoris",
    element: (
      <WithNavbar>
        <Whilist />
      </WithNavbar>
    ),
  },



  // Route admin sans Navbar
  {
    path: "/admin-login",
    element: <AdminLogin />,
  },
  {
    path: "/admin-accueil",
    element: (
      <AdminSecure>
        <AdminAccueil />
      </AdminSecure>
    ),
  },
  {
    path: "/admin-Commande",
    element: (
      <AdminSecure>
        <AdminListCommande />
      </AdminSecure>
    ),
  },
]);

export default router;