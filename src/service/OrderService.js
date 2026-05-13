import apiClient from "../api/acces";

export const getOrders = async () => {
    const response = await apiClient.get("/v1/customer/orders", {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            Accept: "application/json",
        }
    });
    return response.data;
};