import apiClient from "../api/acces";

export const getProductsById = async (idProduct) => {
    const response = await apiClient.get(`/v1/products/${idProduct}`);
    return response.data;
}

export const getProductByCategory = async (categoryId) => {
    const response = await apiClient.get(`/v1/products?category_id=${categoryId}`);
    return response.data;
}

export const getAllProducts = async () => {
    const response = await apiClient.get("/v1/products");
    return response.data;
}
