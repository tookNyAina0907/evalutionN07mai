import apiAdmin from "../../api/acces";
import apiClient from "../../api/acces";

export const getAllOrder = async () => {
    try {
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get("/v1/admin/sales/orders", {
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

export const getAllOrderByPage = async (page) =>{
    try {
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get("/v1/admin/sales/orders?page="+page, {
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

export const getOrderById = async (orderId) => {
    try {
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get(`/v1/admin/sales/orders?id=${orderId}`, {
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

export const getItemsByOrderId = async (orderId) => {
    try {
        const orderData = await getOrderById(orderId);
        const order = orderData.data || orderData.data.data || [];
        // console.log("bbbbbb",order.items);
        const items = order[0].items;
        return items;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
}
export const getMaxPage = async () => {
     try {
        const orderData = await getAllOrder();
        const urlLast = orderData?.links?.last;
        console.log("aaaaaaa",urlLast);
        
        const params = new URL(urlLast).searchParams;
        const page = params.get("page");

        return Number(page);
    } catch (error) {
        console.error("Error fetching orders:", error);
        throw error;
    }
}

