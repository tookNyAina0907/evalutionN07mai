import apiAdmin from "../../api/acces";
import Papa from "papaparse";
// import { getCategoriesByName } from "./categorieService";
import { getOrCreateCategory } from "./categorieService";
export const createProductInit = async (productData) => {
    try {
        // const categorie = await getOrCreateCategory(productData.Categorie);
        // console.log("CATEGORY RESULT:", categorie);
        // console.log("Creating product with category ID:", categorie.id);
        // const categorieId = categorie.id;
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.post(
            "/v1/admin/catalog/products",
            {
                type: productData.type,
                attribute_family_id: 1,
                sku: productData.sku,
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
        console.error(
            "Error creating product:",
            error.response?.data || error.message
        );
        throw error;
    }
};

export const addNbStockToProduct = async (productId, qty) => {
    try {
        const token = localStorage.getItem("adminToken");

        const response = await apiAdmin.post(
            `/v1/admin/catalog/products/${productId}/inventories`,
            {
                inventories: {
                    1: qty
                }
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
        console.error(
            "Error adding stock to product:",
            error.response?.data || error.message
        );
        throw error;
    }
};

export const completeCreateProduct = async (productId, productData, categorieId) => {
    try {
        console.log("------------------",categorieId);
        console.log("---------------------",productId);
        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("channel", "default");
        formData.append("locale", "fr");
        formData.append("sku", productData.sku);
        formData.append("name", productData.name);
        formData.append("url_key", toUrlKey(productData.name));
        formData.append("short_description", productData.name);
        formData.append("description", productData.name);
        formData.append("price", productData.prix_vente);
        formData.append("cost", productData.prix_achat);
        formData.append("status", 1);
        formData.append("visible_individually", 1);
        formData.append("guest_checkout", 1);
        formData.append("channels[]", 1);
        formData.append("categories[]", categorieId);

        formData.append("inventories[1]", productData.stock_initial);

        if (productData.prix_promo !== null && productData.prix_promo !== "") {
            formData.append("special_price", productData.prix_promo);
        }
        formData.append("weight", productData.weight || 1);
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.post(        
            `/v1/admin/catalog/products/${productId}`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating product:", error.response?.data || error.message);
        throw error;
    }
};

export const createProduct = async (productData) => {
    try {
        const initResponse = await createProductInit(productData);
        const productId = initResponse.data.id;
        console.log("Product created with ID:", initResponse);
        // await addNbStockToProduct(productId, productData.stock_initial);
        const categorie = await getOrCreateCategory(productData.Categorie);
        const completeResponse = await completeCreateProduct(productId, productData, categorie.id);
        return completeResponse;
        // return initResponse;
        console.log("Creating product:", productData);
    } catch (error) {
        console.error("Error creating product:", error);
        throw error;
    }
};

export const toUrlKey = (name) => {
    return name.toLowerCase().replace(/\s+/g, "-");
}

export const getProductsBysku = async (sku) => {
    const token = localStorage.getItem("adminToken");
    try {
        const response = await apiAdmin.get("/v1/admin/catalog/products", {
            params: { pagination: 0 },
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        });

        // ✅ response.data est { data: [...], meta: {...} }
        const products = response.data?.data || [];
        console.log("--------------",products);
        const product = products.find(
            (p) => String(p.sku || "").toLowerCase().trim() === 
                   String(sku || "").toLowerCase().trim()
        );

        return product || null;

    } catch (error) {
        console.error("Error fetching products by sku:", error);
        throw error;
    }
};

export const getDataImportProducts = (file) => {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,

            complete: (results) => {
                try {
                    const rows = results.data;

                    validateCSVProduct(rows);
                    const defaultType =
                        (rows.find(r => r.type && r.type.trim() !== "")?.type || "simple").trim();

                    const json = {
                        products: rows
                            .filter((row) => row.sku || row.name)
                            .map((row) => ({
                                type: String(row.type || defaultType).trim(),
                                sku: String(row.sku || "").trim(),
                                name: String(row.name || "").trim(),
                                Categorie: String(row.Categorie || "").trim(),
                                prix_vente: Number(row.prix_vente) || 0,
                                prix_achat: Number(row.prix_achat) || 0,
                                prix_promo:
                                    row.prix_promo !== ""
                                        ? Number(row.prix_promo)
                                        : null,
                                stock_initial: Number(row.stock_initial) || 0,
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

export const validateCSVProduct = (rows) => {
    const errors = [];

    const requiredColumns = [
        "type",
        "sku",
        "name",
        "Categorie",
        "prix_vente",
        "prix_achat",
        "stock_initial"
    ];

    const fileColumns = Object.keys(rows[0] || {});
    const missingColumns = requiredColumns.filter(
        (col) => !fileColumns.includes(col)
    );

    if (missingColumns.length > 0) {
        throw new Error(
            "Nom de colonne non conforme : " + missingColumns.join(", ")
        );
    }
    rows.forEach((row, index) => {
        const line = index + 2;
        if (!row.sku || row.sku.trim() === "") {
            errors.push(`Ligne ${line} : SKU manquant`);
        }
        if (!row.name || row.name.trim() === "") {
            errors.push(`Ligne ${line} : Nom produit manquant`);
        }
        if (!row.type || row.type.trim() === "") {
            // errors.push(`Ligne ${line} : Type produit manquant`);
        }
        const prixVente = Number(row.prix_vente);
        const prixAchat = Number(row.prix_achat);

        if (prixVente < 0) {
            errors.push(`Ligne ${line} : prix_vente négatif`);
        }

        if (prixAchat < 0) {
            errors.push(`Ligne ${line} : prix_achat négatif`);
        }
        const stock = Number(row.stock_initial);
        if (stock < 0) {
            errors.push(`Ligne ${line} : stock négatif`);
        }
    });

    if (errors.length > 0) {
        throw new Error(errors.join(" | "));
    }
    return true;
};

export const getAllProducts = async () => {
    try {
        console.log("hellooooooooooooooooooo");
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get("/v1/admin/catalog/products", {
            params: { pagination: 0 }, // ✅ récupère tout sans pagination
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        });
        return response.data;
    } catch (error) {
        console.error("Erreur récupération produits :", error.response?.data || error.message);
        throw error;
    }
};

// export const getProduitBySku = async (sku) =>{
//     const productData = await getAllProducts();
//     const products = productData.data;
// }