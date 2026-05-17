import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "./../../components/ProductCard";
import { Link } from "react-router-dom";
import { getProductByCategory } from "../../service/productService";
function AllProducts() {
    let [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    // console.log("ID de la catégorie :", id);
    useEffect(() => {
        const fetchProduct = async () => {
                    try {
                        const items = await getProductByCategory(id);
                        console.log(items);
                        const cartData = items.data;
        
                        setProducts(cartData);
                    } catch (error) {
                        console.error(
                            "Erreur lors de la récupération des articles du panier :",
                            error
                        );
                    }
                };
        
                fetchProduct();
    }, [id]);



    return (<>
        <h1>Page de tous les produits</h1>
        <Link to="/">Retour à l'accueil</Link>
        {products.map((product) => (
                <ProductCard key={product.id} product={product} />
        ))}
    </>);
}
export default AllProducts;