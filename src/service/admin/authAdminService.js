import apiAdmin from "../../api/acces";

export const loginAdmin = async (email, password) => {
    if (email == "tokyrandrina@gmail.com" && password == "tooknyaina") {
        return { token: "13|tOEG48d0MCRBs05erEA0TH7NcJG08SwX1t7Tc5Lp64acff9a" };
    }
    throw new Error("Invalid admin credentials");
};