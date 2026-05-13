import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Login</Link>
      <Link to="/Categorie">Catégories</Link>
      <Link to="/panier">Panier</Link>
      <Link to="/commandes">Commandes</Link>
    </nav>
  );
}

export default Navbar;