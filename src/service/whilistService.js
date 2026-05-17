import apiClient from "../api/acces";
import { getAllProducts } from "./productService";
export const addOrRemoveToWishlist = async (productId) => {
    try {
        const response = await apiClient.post(
            `/v1/customer/wishlist/${productId}`,
            {},
            {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token"),
                    Accept: "application/json",
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("Erreur wishlist :", error);
        throw error;
    }
};

export const getProductIdWhilist = async () =>{
    try {
        const token = localStorage.getItem("token");
        const response = await apiClient.get("/v1/customer/wishlist", {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
                "Content-Type": "application/json",
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
}


export const getProductFavoris = async () => {
    try {
        const responseFavorisData = await getProductIdWhilist();
        const allProductData = await getAllProducts();

        const favoris = responseFavorisData?.data || responseFavorisData?.data?.data || [];
        const products = allProductData?.data || allProductData?.data?.data || [];

        const favorisIds = favoris.map(item => item.product.id);

        // console.log("aaaaa",favorisIds);

        const filteredProducts = products.filter(product =>
            favorisIds.includes(product.id)
        );

        return filteredProducts;
    } catch (error) {
        console.error("Erreur favoris :", error);
        return [];
    }
};