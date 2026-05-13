import apiClient from "../api/acces";

export const createOrder = async (orderData) => {
    const response = await apiClient.post("/v1/customer/checkout/save-order", orderData, {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
            Accept: "application/json",
        },
    });
    return response.data;
};

export const createAddresses = async (adresseData) => {
    const addressData = {
        billing: {
            id: null,
            address: [adresseData.adresse],
            save_as_address: false,
            use_for_shipping: true,
            first_name: adresseData.prenom,
            last_name: adresseData.nom,
            email: adresseData.email,
            company_name: "",
            city: adresseData.ville,
            state: adresseData.etat,
            country: "MG",
            postcode: adresseData.codepostal,
            phone: adresseData.numero,
        },
        shipping: {
            id: null,
            address: [adresseData.adresse],
            save_as_address: true,
            first_name: adresseData.prenom,
            last_name: adresseData.nom,
            email: adresseData.email,
            company_name: "",
            city: adresseData.ville,
            state: adresseData.etat,
            country: "MG",
            postcode: adresseData.codepostal,
            phone: adresseData.numero,
        },
    };

    const response = await apiClient.post(
        "/v1/customer/checkout/save-address",
        addressData,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                Accept: "application/json",
                "Content-Type": "application/json",
            },
        }
    );

    return response.data;
};

export const saveShippingMethod = async () => {
    const formData = new FormData();
    const shippingMethod = "free_free";
    formData.append("shipping_method", shippingMethod);

    const response = await apiClient.post(
        "/v1/customer/checkout/save-shipping",
        formData,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                Accept: "application/json",
            },
        }
    );

    return response.data;
};

export const savePaymentMethod = async () => {
    const paymentMethod = "cashondelivery";
    const response = await apiClient.post(
        "/v1/customer/checkout/save-payment",
        {
            payment: {
                method: paymentMethod,
            },
        },
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                Accept: "application/json",
                "Content-Type": "application/json",
            },
        }
    );

    return response.data;
};

export const validerCommande = async () => {
    const response = await apiClient.post(
        "/v1/customer/checkout/save-order",
        {},
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                Accept: "application/json",
            },
        }
    );
    return response.data;
}