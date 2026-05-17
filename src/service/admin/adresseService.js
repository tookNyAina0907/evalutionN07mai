import apiAdmin from "../../api/acces";
// import apiClient from "../../api/acces";

export const getAllCustomersAdresse = async (customerId) => {
    try {
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get(`/v1/admin/customers/${customerId}/addresses`, {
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

// export const deleteAllAdresseByCustomerId = 
export const deleteAllAdresseByCustomerId = async (customerId) => {
    try {
        const customerData = await getAllCustomersAdresse(customerId);
        // console
        const customers = customerData.data || customerData.data.data || [];
        const indice = customers.map((customer) => customer.id);

        if (indice.length === 0) {
            
        } else {
            const token = localStorage.getItem("adminToken");
            const response = await apiAdmin.post(
                `/v1/admin/customers/${customerId}/addresses/mass-destroy`,
                {
                    indices: indice,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                }
            );
            return response.data;
        }
    } catch (error) {
        console.error("Erreur lors de la suppression des adresse :", error);
        throw error;
    }
};