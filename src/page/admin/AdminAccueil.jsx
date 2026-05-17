import { useState } from "react";
import { createCustomer } from "../../service/admin/CustomerSerice";
import { getDataFromCustomers } from "../../service/admin/CustomerSerice";
import { createProduct } from "../../service/admin/productServices";
import { getDataImportProducts } from "../../service/admin/productServices";
import {
  getDataCheckOut,
  createAllCommande,
} from "../../service/admin/CheckOutService";
import {
  deleteAllSansApi,
  deleteAllAdresse,
  deleteAllCustomersPersonnal,
  deleteAllCategorie,
  deleteAllProduct,
} from "../../service/admin/deleteAdminService";
import { dezip , getNameByImage,uploadImagesFromZip} from "../../service/admin/imagesService";
function AdminAccueil() {
  const [usersFile, setUsersFile] = useState(null);
  const [productsFile, setProductsFile] = useState(null);
  const [ordersFile, setOrdersFile] = useState(null);
  const [zipFile, setZipFile] = useState(null);

  console.log("admin token:", localStorage.getItem("adminToken"));

  const handleUsersSubmit = async () => {
    try {
      const customersData = await getDataFromCustomers(usersFile);
      const customers = customersData.users;

      for (const customer of customers) {
        try {
          await createCustomer(customer);
          console.log("Utilisateur créé :", customer);
        } catch (error) {
          console.error(
            "Erreur utilisateur :",
            error.response?.data || error.message
          );
        }
      }
    } catch (error) {
      console.error(
        "Erreur lors de l'importation des utilisateurs :",
        error.message
      );
    }
  };

  const handleProductsSubmit = async () => {
    try {
      const productsData = await getDataImportProducts(productsFile);
      const products = productsData.products;

      for (const product of products) {
        try {
          await createProduct(product);
          console.log("Produit créé :", product);
        } catch (error) {
          console.error(
            "Erreur produit :",
            error.response?.data || error.message
          );
        }
      }
    } catch (error) {
      console.error("Erreur import fichier :", error);
    }
  };

  const handleOrdersSubmit = async () => {
    const commandesData = await getDataCheckOut(ordersFile);
    const usersData = await getDataFromCustomers(usersFile);

    const users = usersData.users;
    const checkouts = commandesData.checkouts;

    for (const checkout of checkouts) {
      await createAllCommande(users, checkout);
    }
  };

  const handleAllSubmit = async (e) => {
    e.preventDefault();

    try {
      if (usersFile) {
        await handleUsersSubmit();
      }

      if (productsFile) {
        await handleProductsSubmit();
      }

      if (ordersFile) {
        await handleOrdersSubmit();
      }

      alert("Importation terminée avec succès.");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'importation.");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteAllSansApi();
      await deleteAllAdresse();
      await deleteAllCustomersPersonnal();
      await deleteAllProduct();
      await deleteAllCategorie();

      console.log("delete");
      alert("Réinitialisation terminée.");
    } catch (error) {
      console.log("tsy nety fa vendrana be");
      console.error(error);
    }
  };

  // Import du fichier ZIP
  const handleZipSubmit = async (e) => {
    e.preventDefault();


    if (!zipFile) {
      alert("Veuillez sélectionner un fichier ZIP.");
      return;
    }


    try {
      const formData = new FormData();
      formData.append("file", zipFile);

      console.log("Fichier ZIP sélectionné :", zipFile);
      await uploadImagesFromZip(zipFile);

      // Exemple si tu veux envoyer le zip au backend
      // await uploadZip(formData);

      alert("Fichier ZIP prêt à être traité.");
    } catch (error) {
      console.error("Erreur import ZIP :", error);
      alert("Erreur lors de l'import du ZIP.");
    }
  };

  return (
    <div>
      <h1>Bienvenue sur la page d'accueil de l'administration</h1>

      {/* Import CSV */}
      <form onSubmit={handleAllSubmit}>
        <h2>Importer les utilisateurs</h2>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setUsersFile(e.target.files[0])}
        />

        <hr />

        <h2>Importer les produits</h2>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setProductsFile(e.target.files[0])}
        />

        <hr />

        <h2>Importer les commandes</h2>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setOrdersFile(e.target.files[0])}
        />

        <hr />

        <button type="submit">Importer toutes les données</button>
      </form>

      <hr />

      <form onSubmit={handleZipSubmit}>
        <h2>Importer un fichier ZIP</h2>
        <input
          type="file"
          accept=".zip"
          onChange={(e) => setZipFile(e.target.files[0])}
        />
        <br />
        <br />
        <button type="submit">Importer le ZIP</button>
      </form>

      <hr />

      <button onClick={handleDelete}>Réinitialiser</button>
    </div>
  );
}

export default AdminAccueil;