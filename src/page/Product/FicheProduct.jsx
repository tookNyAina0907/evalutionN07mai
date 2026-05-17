import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import apiClient from "../../api/acces";
import { addToCart } from "../../service/cartService";
import { getProductsById } from "../../service/productService";
function FicheProduct() {
    // const { id } = useParams();
    const handleAddToCart = (e, productId) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const quantity = formData.get("quantity");
        const tokenUser = localStorage.getItem("token");
        addToCart(productId, quantity,tokenUser)
            .then((data) => {
                console.log("Produit ajouté au panier :", data);
            })
            .catch((error) => {
                console.error("Erreur lors de l'ajout au panier :", error);
            });
    };

    const [product, setProduct] = useState(null);
    const { id } = useParams();
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductsById(id);
                setProduct(data.data);
            } catch (error) {
                console.error("Erreur lors de la récupération du produit :", error);
            }
        };
        fetchProduct();
    }, [id]);
    return (
        <div>
            <h1>Fiche Product</h1>
            {product ? (
                <div>
                    <img src={product.medium_image_url} alt={product.name} />
                    <p>Nom: {product.name}</p>
                    <p>Prix: {product.formatted_regular_price} et {product.formatted_special_price}</p>
                    {product.description}
                    <form action="" onSubmit={(e) => handleAddToCart(e, product.id)}>
                        <input type="number" name="quantity" placeholder="Quantité" />
                        <button type="submit">Ajouter au panier</button>
                    </form>
                </div>
                
            ) : (
                <p>Chargement...</p>
            )}
        </div>
    );
}
export default FicheProduct;