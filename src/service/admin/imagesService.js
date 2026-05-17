import JSZip, { forEach } from "jszip";
import { getProductsBysku } from "./productServices";
import { getAllCategorie } from "./categorieService";
import apiAdmin from "../../api/acces";
import apiClient from "../../api/acces";
import { toUrlKey } from "./productServices";
export const dezip = async (file) => {
    try {
        const zip = new JSZip();
        const content = await zip.loadAsync(file);

        const images = [];

        for (const path in content.files) {
            const entry = content.files[path];

            if (entry.dir) continue;
            if (path.startsWith("__MACOSX")) continue;
            if (path.includes("._")) continue;
            const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(path);
            if (!isImage) continue;

            console.log("Image valide :", path);

            // lire en blob (utile pour React)
            const blob = await entry.async("blob");
            const url = URL.createObjectURL(blob);

            images.push({
                name: path,
                url,
            });
        }

        return images;
    } catch (error) {
        console.error("Erreur dézip :", error);
        return [];
    }
};

export const getNameByImage = async (img) => {
    if (!img || !img.name) return null;

    const fileName = img.name.split("/").pop(); // sk-l.jpg
    const nameWithoutExt = fileName.replace(/\.[^/.]+$/, ""); // sk-l

    return nameWithoutExt;
};

export const uploadImagesFromZip = async (zipFile) => {
    try {
        const images = await dezip(zipFile);

        if (images.length === 0) {
            throw new Error("Aucune image trouvée dans le zip");
        }

        const results = [];

        for (const img of images) {
            try {
                const sku = await getNameByImage(img);
                if (!sku) {
                    results.push({ img: img.name, success: false, error: "SKU introuvable" });
                    continue;
                }
                console.log(`▶ Traitement image : ${img.name} → SKU: ${sku}`);
                const product = await getProductsBysku(sku);
                if (!product?.id) {
                    results.push({ img: img.name, success: false, error: `Produit introuvable pour SKU: ${sku}` });
                    continue;
                }
                const extension = img.name.split(".").pop();
                const file = new File([await fetch(img.url).then(r => r.blob())],
                    `${sku}.${extension}`,
                    { type: `image/${extension}` }
                );

                await uploadProductImage(product.id, sku, file);

                console.log(`  ✓ Image uploadée pour ${sku} (product_id=${product.id})`);
                results.push({ img: img.name, sku, productId: product.id, success: true });

            } catch (error) {
                console.error(`  ✗ Échec ${img.name} :`, error.message);
                results.push({ img: img.name, success: false, error: error.message });
            }
        }

        const ok = results.filter(r => r.success).length;
        const ko = results.filter(r => !r.success).length;
        console.log(`\n═══ Upload terminé : ${ok} succès, ${ko} échec(s) ═══`);

        return results;

    } catch (error) {
        console.error("Erreur uploadImagesFromZip :", error.message);
        throw error;
    }
};
export const uploadProductImage = async (productId, sku, file) => {
    try {
        const token = localStorage.getItem("adminToken");

        // Récupérer les données actuelles
        const existing = await apiAdmin.get(`/v1/admin/catalog/products/${productId}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        const product = existing.data?.data;
        console.log("aaaaaaaaaaa",product);
        const idcat = await getIdCategorie(product.id);
        console.log("aaaaaaaaaaaaaaaaaaaaaa",idcat);
        const formData = new FormData();

        formData.append("_method", "PUT");
        formData.append("channel", "default");
        formData.append("locale", "fr");
        formData.append("sku", product.sku);
        formData.append("name", product.name);
        formData.append("url_key", toUrlKey(product.name));
        formData.append("short_description", product.name);
        formData.append("description", product.name);
        formData.append("price", product.price);
        formData.append("cost", product.cost);
        formData.append("status", 1);
        formData.append("visible_individually", 1);
        formData.append("guest_checkout", 1);
        formData.append("channels[]", 1);
        formData.append("categories[]", idcat);

        formData.append("inventories[1]", product.stock_initial);

        if (product.special_price !== null && product.special_price !== "") {
            formData.append("special_price", product.special_price);
        }
        const extension = file.name.split(".").pop();
        const renamedFile = new File([file], `${sku}.${extension}`, {
            type: file.type,
        });
        formData.append("weight", product.weight || 1);
        formData.append("images[files][]", renamedFile);
        formData.append("images[position][]", 0);
        const response = await apiAdmin.post(
            `/v1/admin/catalog/products/${productId}`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        // throw new Error("nooooo");

        return response.data;
    } catch (error) {
        console.error("Erreur upload image :", error.response?.data || error.message);
        throw error;
    }
};

export const getDataByCategorie = async (productId, categorieId) => {
    const response = await apiClient.get(
        `/v1/products?category_id=${categorieId}&id=${productId}`
    );
    return response.data;
};

export const getIdCategorie = async (productId) => {
    try {
        const categorieData = await getAllCategorie();
        const categories = categorieData?.data?.data || categorieData?.data || [];

        for (const category of categories) {
            const categoryId = category.id;
            console.log("categorie ",categoryId);

            const response = await getDataByCategorie(productId, categoryId);
            // console.log("reponse",response);
            const products = response.data;
            if (products.length > 0) {
                for(const prod of products){
                    
                    if (productId == prod.id) {
                        console.log("iddddddd",productId);
                        console.log("vraiiiiii",categoryId);
                        return categoryId;
                    }
                }
            }
        }
        return null;
    } catch (error) {
        console.error("Erreur dans getIdCategorie :", error);
        return null;
    }
};

