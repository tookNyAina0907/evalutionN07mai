import { useState } from "react";
import { createAddresses } from "./../../service/checkOutService";
import { saveShippingMethod } from "./../../service/checkOutService";
import { savePaymentMethod } from "./../../service/checkOutService";
import { validerCommande } from "./../../service/checkOutService";
function Checkout() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const usertoken = localStorage.getItem("token");
    const formData = new FormData(e.target);

    const data = {
      prenom: formData.get("prenom"),
      nom: formData.get("nom"),
      email: formData.get("email"),
      numero: formData.get("numero"),
      adresse: formData.get("adresse"),
      ville: formData.get("ville"),
      etat: formData.get("etat"),
      codepostal: formData.get("codepostal"),
    };

    try {
      setLoading(true);
      setMessage("");
      const addressResponse = await createAddresses(data,usertoken);
      console.log("Adresse enregistrée :", addressResponse);

      setMessage("Adresse validée avec succès.");
    } catch (error) {
      console.error("Erreur :", error.response?.data || error.message);
      setMessage("Erreur lors de la validation de la commande.");
    } finally {
      setLoading(false);
    }
  };

  const handleValiderCommande = async () => {
    try {
      const usertoken = localStorage.getItem("token");
      const shippingResponse = await saveShippingMethod(usertoken);
      console.log("Méthode de livraison enregistrée :");

      const paymentResponse = await savePaymentMethod(usertoken);
      console.log("Méthode de paiement enregistrée :");
      const response = await validerCommande(usertoken);
      const order = response.data.order;
      console.log("aaaaaa",order.id);
      const items = order.items;
      console.log("itemss",items);
      console.log("Commande validée !");
    } catch (error) {
      setMessage("Erreur lors de la validation de la commande.");
      console.error("Erreur lors de la validation de la commande :", error.response?.data || error.message);
    }

  }

  return (
    <div>
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="prenom">Prénom :</label>
          <input type="text" id="prenom" name="prenom" required />
        </div>

        <div>
          <label htmlFor="nom">Nom :</label>
          <input type="text" id="nom" name="nom" required />
        </div>

        <div>
          <label htmlFor="email">Email :</label>
          <input type="email" id="email" name="email" required />
        </div>

        <div>
          <label htmlFor="numero">Téléphone :</label>
          <input type="text" id="numero" name="numero" required />
        </div>

        <div>
          <label htmlFor="adresse">Adresse :</label>
          <input type="text" id="adresse" name="adresse" required />
        </div>

        <div>
          <label htmlFor="ville">Ville :</label>
          <input type="text" id="ville" name="ville" required />
        </div>

        <div>
          <label htmlFor="etat">État / Région :</label>
          <input type="text" id="etat" name="etat" required />
        </div>

        <div>
          <label htmlFor="codepostal">Code postal :</label>
          <input type="text" id="codepostal" name="codepostal" required />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Enregistrement..." : "valider adresse et méthode de livraison"}
        </button>
      </form>

      <h3>Livraison : gratuite</h3>
      <p>{message}</p>
      <button onClick={handleValiderCommande}>Valider la commande</button>
    </div>
  );
}

export default Checkout;