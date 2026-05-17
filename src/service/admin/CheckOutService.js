import apiAdmin from "../../api/acces";
import Papa from "papaparse";
import apiClient from "../../api/acces";
import { loginCustomer } from "../authservice";
import { addToCart } from "../cartService";
import { validerCommande } from "../checkOutService";
import { saveShippingMethod } from "../checkOutService";
import { savePaymentMethod } from "../checkOutService";
import { createAddresses } from "../checkOutService";
import { getAllProducts } from "./productServices";
// import apiClient from "../api/acces";

export const getDataCheckOut = (file) => {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,

            complete: (results) => {
                try {
                    const rows = results.data;
                    validateCheckOutCSV(rows);
                    const json = {
                        checkouts: rows
                            .filter((row) => row.client || row.achat)
                            .map((row) => ({
                                date: String(row.date || "").trim(),
                                heure: String(row.heure || "").trim(),
                                client: String(row.client || "").trim(),
                                achat: String(row.achat || "").trim(),
                                status: String(row.status || "").trim(),
                            })),
                    };

                    resolve(json);
                } catch (error) {
                    reject(error);
                }
            },

            error: (error) => {
                reject(error);
            },
        });
    });
};

export const validateCheckOutCSV = (rows) => {
    const requiredColumns = [
        "date",
        "heure",
        "client",
        "achat",
        "status",
    ];

    const fileColumns = Object.keys(rows[0] || {});
    const missingColumns = requiredColumns.filter(
        (column) => !fileColumns.includes(column)
    );

    if (missingColumns.length > 0) {
        throw new Error(
            "Nom de colonne non conforme : " +
            missingColumns.join(", ")
        );
    }

    const errors = [];

    const isValidDate = (date) => {
        return /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(date);
    };

    const isValidTime = (time) => {
        return /^([01][0-9]|2[0-3]):([0-5][0-9])$/.test(time);
    };

    rows.forEach((row, index) => {
        const line = index + 2;

        if (!row.date || !isValidDate(String(row.date).trim())) {
            errors.push(
                `Ligne ${line} : format de date invalide (${row.date})`
            );
        }
        if (!row.heure || !isValidTime(String(row.heure).trim())) {
            errors.push(
                `Ligne ${line} : format d'heure invalide (${row.heure})`
            );
        }
        if (!row.client || String(row.client).trim() === "") {
            errors.push(`Ligne ${line} : client manquant`);
        }
        if (!row.achat || String(row.achat).trim() === "") {
            errors.push(`Ligne ${line} : achat manquant`);
        }
        if (!row.status || String(row.status).trim() === "") {
            errors.push(`Ligne ${line} : status manquant`);
        }
    });

    if (errors.length > 0) {
        throw new Error(errors.join(" | "));
    }

    return true;
};

const getUserData = async (userEmail, users) => {
    for (const user of users) {
        if (String(userEmail) === String(user.email)) {
            return user;
        }
    }
    return null;
};

const getUserToken = async (userData) => {
    // console.log("aaaaaa",userData);
    const response = await loginCustomer(userData.email, userData.pwd);
    return response.token;
}

export const addCartVersionAdmin = async (products, Usertoken) => {
    for (const product of products) {
        const id = await getIdProductBysku(product.product);
        const response = await addToCart(id, product.qty, Usertoken);
        console.log("id", id, "qty", product.qty);
    }
    // return response;
};

export const createDataUserAdresse = async (userData) => {
    const data = {
        prenom: userData.prenom || userData.first_name || "Client",
        nom: userData.nom || userData.last_name || "Import",
        email: userData.email,

        numero: userData.numero || userData.phone || "0340000000",
        adresse: userData.adresse || "Antananarivo",
        ville: userData.ville || "Antananarivo",
        etat: userData.etat || "Analamanga",
        codepostal: userData.codepostal || "101",
    };

    return data;
};

const getIdProductBysku = async (sku) => {
    const productData = await getAllProducts();
    const products = productData.data?.data || productData.data || [];
    for (const product of products) {
        if (String(product.sku) === String(sku)) {
            return product.id;
        }
    }
    return null;

}

// export const ValiderCommandeAdmin = async (Usertoken,userData) => {
//     const createData = await createDataUserAdresse(userData);
//     console.log(userData);
//     const responsePayement = await savePaymentMethod(Usertoken);
//     const responseShipping = await saveShippingMethod(Usertoken);
//     // const response = await validerCommande(Usertoken);
//     // return response;
// }

// export const ValiderComplete = async (statut,Usertoken) => {
//     const OrderData = await ValiderCommandeAdmin(Usertoken);

//     if (statut ==="completed") {

//     }

// }

export const modifieDate = async (orderId, date, heure) => {
    const formatted = formatDateTime(date, heure);

    console.log("", formatted);
    const response = await fetch(
        `http://localhost:3000/api/commands/${orderId}/date`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                date: formatted, // IMPORTANT: même nom que backend
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erreur mise à jour date");
    }

    return data;
};
export const createAllCommande = async (userData, commandeData) => {
    const user = await getUserData(commandeData.client, userData);

    if (!user) {
        throw new Error(`Utilisateur introuvable : ${commandeData.client}`);
    }
    const token = await getUserToken(user);
    const addressData = await createDataUserAdresse(user);
    const products = getProductAndQtyFromAchat(commandeData.achat);

    if (products.length === 0) {
        throw new Error("Aucun produit trouvé dans la commande.");
    }
    console.log("", products);
    await addCartVersionAdmin(products, token);
    await createAddresses(addressData, token);
    await saveShippingMethod(token);
    await savePaymentMethod(token);
    const orderData = await validerCommande(token);

    const order = orderData.data.order || orderData.data.data.order || [];
    const orderId = order.id;
    const items = order.items;
    await modifieDate(
        orderId,
        commandeData.date,
        commandeData.heure
    );
    if (commandeData.status?.toLowerCase() === "completed") {
        await createShipment(orderId, items);
        await createInvoice(orderId, items);
    }

    return orderData;
};
export const createShipment = async (orderId, items) => {
    try {
        const token = localStorage.getItem("adminToken");
        const shipmentItems = {};
        let totalQty = 0;

        for (const item of items) {
            shipmentItems[item.id] = { "1": item.qty_ordered };
            totalQty += item.qty_ordered;
        }
        const response = await apiAdmin.post(
            `/v1/admin/sales/shipments/${orderId}`,
            {
                shipment: {
                    carrier_title: "Import",
                    track_number: `IMPORT-${orderId}`,
                    source: 1,
                    total_qty: totalQty,
                    items: shipmentItems,
                },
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
    } catch (error) {
        console.error("Erreur création expédition :", error.response?.data || error.message);
        throw error;
    }
};

export const createInvoice = async (orderId, items) => {
    try {
        const token = localStorage.getItem("adminToken");
        const invoiceItems = {};
        for (const item of items) {
            invoiceItems[item.id] = item.qty_ordered;
        }

        const response = await apiAdmin.post(
            `/v1/admin/sales/invoices/${orderId}`,
            {
                invoice: {
                    items: invoiceItems,
                },
                can_create_transaction: 1,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("Erreur création facture :", error.response?.data || error.message);
        throw error;
    }
};

export const getProductAndQtyFromAchat = (achat) => {
    const matches = achat.match(/\["(.*?)";(\d+)\]/g);

    if (!matches) return [];

    return matches.map((item) => {
        const [, product, qty] = item.match(/\["(.*?)";(\d+)\]/);

        return {
            product,
            qty: Number(qty),
        };
    });
};
export const formatDateTime = (date, time) => {
    const [day, month, year] = date.split("/");

    return `${year}-${month}-${day} ${time}:00`;
};