import apiClient from "../api/acces";

export const getCategories = async (page) => {
    const response = await apiClient.get(`/v1/categories?page=${page}`);
    return response.data;
};