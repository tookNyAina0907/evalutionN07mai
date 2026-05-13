import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { addToCart } from "./../service/cartService";
function ProductCard({ product }) {
  const handleAddToCart = (e, productId) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const quantity = formData.get("quantity");

    addToCart(productId, quantity)
      .then((data) => {
        console.log("Ajout panier OK :", data);
      })
      .catch((err) => {
        console.error("Erreur :", err);
      });
  };
  return (<>
    <div>
      <Link to={`/fiche-product/${product.id}`}>
        voir fiche produit
      </Link>
      <p>Nom: {product.name}</p>
      <p>Prix: {product.price}</p>
      <img src={product.medium_image_url} alt={product.name} />
      <form action="" onSubmit={(e) => handleAddToCart(e, product.id)}>
        <input type="number" name="quantity" placeholder="Quantité" />
        <button type="submit">Ajouter au panier</button>
      </form>
    </div>

  </>);
}

export default ProductCard;