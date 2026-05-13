import apiClient from "../api/acces";

// export const getCart = async () => {
//   const response = await apiClient.get("/v1/cart");
//   return response.data;
// };

export const addToCart = async (productId, quantity) => {
    const response = await apiClient.post(`/v1/customer/cart/add/${productId}`, {
        product_id: productId,
        is_buy_now: 0,
        quantity: quantity,
    },
        {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("token"),
                Accept: "application/json",
            },
        }
    );
    return response.data;
};

export const updateCartItem = async (qtyObject) => {
    const response = await apiClient.put(
        `/v1/customer/cart/update`,
        {
            qty: qtyObject,
        },
        {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("token"),
                Accept: "application/json",
            },
        }
    );

    return response.data;
};

export const getCartItems = async () => {
    const response = await apiClient.get("/v1/customer/cart", {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
            Accept: "application/json",
        },
    });
    return response.data;
};

export const removeFromCart = async (itemId) => {
    const response = await apiClient.delete(`/v1/customer/cart/remove/${itemId}`, {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
            Accept: "application/json",
        },
    });
    return response.data;
};

// export const removeFromCart = async (itemId) => {
//   const response = await apiClient.delete(`/v1/cart/${itemId}`);
//   return response.data;
// };
