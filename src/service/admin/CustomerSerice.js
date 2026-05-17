import apiAdmin from "../../api/acces";
import apiClient from "../../api/acces";
import { registerCustomer } from "../authservice";
// import * as XLSX from "xlsx";
import Papa from "papaparse";

export const createCustomer = async (customerData) => {
    try {     
        return registerCustomer(
            customerData.nom,
            customerData.prenom,
            customerData.email,
            customerData.pwd,
            customerData.pwd
        );
    } catch (error) {
        console.error(
            "Error creating customer:",
            error.response?.data || error.message
        );
        throw error;
    }
};

export const getDataFromCustomers = (file) => {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,          // Utilise la première ligne comme en-têtes
            skipEmptyLines: true,  // Ignore les lignes vides

            complete: (results) => {
                try {
                    const rows = results.data;

                    validateCustomersCSV(rows);
                    const json = {
                        users: rows
                            .filter((r) => r.email || r.nom)
                            .map((r) => ({
                                nom: String(r.nom || "").trim(),
                                prenom: String(r.prenom || "").trim(),
                                email: String(r.email || "").trim(),
                                pwd: String(r.pwd || "").trim(),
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

export const validateCustomersCSV = (rows) => {
    const requiredColumns = [
        "nom",
        "prenom",
        "email",
        "pwd",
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

    // const isValidEmail = (email) => {
    //     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    // };

    rows.forEach((row, index) => {
        const line = index + 2;
        if (!row.nom || String(row.nom).trim() === "") {
            errors.push(`Ligne ${line} : nom manquant`);
        }
        if (!row.prenom || String(row.prenom).trim() === "") {
            errors.push(`Ligne ${line} : prénom manquant`);
        }
        if (!row.email || String(row.email).trim() === "") {
            errors.push(`Ligne ${line} : email manquant`);
        } 
        // else if (!isValidEmail(String(row.email).trim())) {
        //     errors.push(
        //         `Ligne ${line} : email invalide (${row.email})`
        //     );
        // }
        if (!row.pwd || String(row.pwd).trim() === "") {
            errors.push(`Ligne ${line} : mot de passe manquant`);
        }
    });

    if (errors.length > 0) {
        throw new Error(errors.join(" | "));
    }

    return true;
};

export const getAllCustomers = async () =>{
    try {
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get("/v1/admin/customers", {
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