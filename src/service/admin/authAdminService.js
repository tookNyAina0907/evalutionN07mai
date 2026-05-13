import apiAdmin from "../../api/acces";

export const loginAdmin = async (email, password) => {
    const response = await apiAdmin.post("/login", {
        email,
        password,
        device_name: "web",
    });
    return response.data;
};