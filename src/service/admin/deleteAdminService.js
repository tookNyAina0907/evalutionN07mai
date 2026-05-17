import apiAdmin from "../../api/acces";

import { getAllProducts } from "./productServices";
import { getAllCategorie } from "./categorieService";
import { getAllCustomers } from "./CustomerSerice";
import { deleteAllAdresseByCustomerId } from "./adresseService";

export const deleteAllCategorie = async () => {
    try {
        const categorieData = await getAllCategorie();
        const categories =
            categorieData.data || categorieData.data?.data || [];
        const indice = categories.map((category) => category.id);
        if (indice.length === 0) {
            // throw new Error("Aucune catégorie à supprimer.");
        } else {
            const token = localStorage.getItem("adminToken");
            const response = await apiAdmin.post(
                "/v1/admin/catalog/categories/mass-destroy",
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
        console.error("Erreur lors de la suppression des catégories :", error);
        throw error;
    }
};

export const deleteAllProduct = async () => {
    try {
        const productData = await getAllProducts();
        const products =
            productData.data || productData.data?.data || [];
        const indice = products.map((produit) => produit.id);
        console.log("aaaaaaaaa",indice);
        if (indice.length === 0) {
            // throw new Error("Aucune produit à supprimer.");
        } else {
            const token = localStorage.getItem("adminToken");
            const response = await apiAdmin.post(
                "/v1/admin/catalog/products/mass-destroy",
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
        console.error("Erreur lors de la suppression des catégories :", error);
        throw error;
    }
};

export const deleteAllCustomersPersonnal = async () => {
    try {
        const customerData = await getAllCustomers();
        const customers = customerData.data || customerData.data.data || [];
        const indice = customers.map((customer) => customer.id);
        if (indice.length === 0) {
            // throw new Error("Aucune utilisateur à supprimer.");
        } else {
            const token = localStorage.getItem("adminToken");
            const response = await apiAdmin.post(
                "/v1/admin/customers/mass-destroy",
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
        console.error("Erreur lors de la suppression des catégories :", error);
        throw error;
    }
};

export const deleteAllAdresse = async () => {
    try {
        const customerData = await getAllCustomers();
        const customers = customerData.data || customerData.data.data || [];
        const indice = customers.map((customer) => customer.id);
        if (indice.length === 0) {
            // throw new Error("Aucune utilisateuradresse à supprimer.");
        }
        for (const ind of indice) {
            console.log("aaaaaaaaaaaaaa", ind);
            await deleteAllAdresseByCustomerId(ind);
        }
    } catch (error) {
        console.error("Erreur lors de la suppression des catégories :", error);
        throw error;
    }
}

export const deleteAllSansApi = async () => {
    const response = await fetch("http://localhost:3000/api/reset", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || data.message || "Erreur lors de la réinitialisation"
        );
    }

    return data;
};