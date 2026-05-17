import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { addToCart } from "./../service/cartService";
import { addOrRemoveToWishlist } from "../service/whilistService";
function ProductCard({ product }) {
  const handleAddToCart = (e, productId) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const quantity = formData.get("quantity");
    const tokenUser = localStorage.getItem("token");
    console.log("token" , tokenUser);
    addToCart(productId, quantity,tokenUser)
      .then((data) => {
        console.log("Ajout panier OK :", data);
      })
      .catch((err) => {
        console.error("Erreur :", err);
      });
  };
  const handleAddToWhilist = async (productId) =>{
    try {
      await addOrRemoveToWishlist(productId);
      console.log("add bien");
    } catch (error) {
      console.error("error",error);
    }
  }
  return (<>
    <div>
      <Link to={`/fiche-product/${product.id}`}>
        voir fiche produit
      </Link>
      <p>Nom: {product.name}</p>
      <p>Prix: {product.price}</p>
      <img src={product.base_image.small_image_url} alt={product.name} />
      {/* <p>{product.base_image.small_image_url}</p> */}
      <form action="" onSubmit={(e) => handleAddToCart(e, product.id)}>
        <input type="number" name="quantity" placeholder="Quantité" />
        <button type="submit">Ajouter au panier</button>
      </form>
      <button onClick={() => handleAddToWhilist(product.id)}>ajouter au favoris</button>
    </div>

  </>);
}

export default ProductCard;