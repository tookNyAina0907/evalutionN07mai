import apiAdmin from "../../api/acces";
export const createCategory = async (name) => {
    try {
        const formData = new FormData();

        const safeName = String(name || "").trim();

        formData.append("locale", "all");
        formData.append("name", safeName);
        formData.append("slug", toUrlKey(safeName));

        formData.append("status", 1);
        formData.append("position", 1);
        formData.append("display_mode", "products_and_description");
        formData.append("description", safeName);

        // 🔥 IMPORTANT: Bagisto accepte mieux plusieurs append
        formData.append("attributes[]", "11"); // utilise un ID valide (ex: 11)

        formData.append("parent_id", 1);

        const token = localStorage.getItem("adminToken");

        const response = await apiAdmin.post(
            "/v1/admin/catalog/categories",
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        console.log("responde",response.data);

        return response.data;
    } catch (error) {
        console.log("422 ERROR DETAILS:");
        console.log(error.response?.data);
        throw error;
    }
};
export const getCategories = async () => {
    try {
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get("/v1/admin/catalog/categories", {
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
};

export const findCategoryByName = async (name) => {
    try {
        console.log("CATEGORY INPUT:", name);
        const response = await getAllCategorie();

        const categories = response.data?.data || response.data || [];

        const category = categories.find(
            (cat) =>
                String(cat.name || "")
                    .toLowerCase()
                    .trim() === String(name || "").toLowerCase().trim()
        );


        console.log("Found category:", category);
        return category;
    } catch (error) {
        console.error("Error fetching category by name:", error);
        throw error;
    }
};

export const getOrCreateCategory = async (name) => {
    try {
        let category = await findCategoryByName(name);
        console.log("getOrCreateCategory - Found category:", category);
        if (!category) {
            console.log(`Category "${name}" not found. Creating new category.`);
            const categoryData = await createCategory(name);
            category = categoryData.data;
            // console.log("________________"+category);
        } else {
            console.log(`Category "${name}" already exists.`);
        }
        // console.log("________________"+category);
        return category;
    } catch (error) {
        console.error("Error in getOrCreateCategory:", error);
        throw error;
    }
};

export const toUrlKey = (str) => {
    if (!str) return "";

    return String(str)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

export const getAllCategorie = async () => {
    try {
        console.log("hellooooooooooooooooooo");
        const token = localStorage.getItem("adminToken");
        const response = await apiAdmin.get("/v1/admin/catalog/categories", {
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