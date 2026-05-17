import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../../service/categorieService";
function Categorie() {
  const navigate = useNavigate();
  let [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  let [page, setPage] = useState(5);
  useEffect(() => {
    setLoading(true);

    getCategories(page)
      .then((data) => {
        setCategories(data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur :", error);
        setLoading(false);
      });
  }, [page]);

  return (<>
    <h1>Page des catégories</h1>
    <button onClick={() => setPage(page - 1)} disabled={page === 1}>
      Précédent
    </button>
    <button onClick={() => setPage(page + 1)} disabled={page === 5}>
      Suivant
    </button>
    <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Actions</th>
          <th>ID</th>
          <th>Nom</th>
          <th>Ordre</th>
          <th>Statut</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((categorie) => (
          <tr key={categorie.id}>
            <td>
              <Link to={`/categories/${categorie.id}`}>
                Voir produits
              </Link>
              {/* <button style={{ marginLeft: "5px" }}>Supprimer</button> */}
            </td>
            <td>{categorie.id}</td>
            <td>{categorie.name}</td>
            <td>{categorie.position}</td>
            <td>{categorie.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>)
}

export default Categorie;