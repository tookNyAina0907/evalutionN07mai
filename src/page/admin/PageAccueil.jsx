import { useState } from "react";

function PageAccueil() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Fichier sélectionné :", file);

  };

  return (
    <div>
      <h1>Bienvenue sur la page d'accueil de l'administration</h1>

      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleFileChange} />
        <button type="submit">Importer</button>
      </form>

      <button>Réinitialiser les données</button>
    </div>
  );
}

export default PageAccueil;