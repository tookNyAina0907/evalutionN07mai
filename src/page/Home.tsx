import { Link } from "react-router-dom";
function Home() {
  return (
  <>
  <h1>Page d'accueil</h1>
  <Link to="/categories">Voir les catégories</Link></>
  );
}

export default Home;