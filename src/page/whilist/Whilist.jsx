import { useState, useEffect } from "react";
import { getProductIdWhilist } from "../../service/whilistService";
import { getProductFavoris } from "../../service/whilistService";
import ProductCard from "../../components/ProductCard";
function Whilist() {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchWishlist = async () => {
        try {
            const data = await getProductFavoris();
            const items = data?.data || data?.data?.data || [];
            setWishlist(data);
        } catch (error) {
            console.error("Erreur wishlist :", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);

    return (
    <>
        <h1>Liste des favoris</h1>

        {loading ? (
            <p>Chargement...</p>
        ) : (
            wishlist.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))
        )}
    </>
);
}

export default Whilist;