import apiClient from "../api/acces";

export const loginCustomer = async (email, password) => {
  const response = await apiClient.post("/v1/customer/login", {
    email,
    password,
    device_name: "web",
  });

  return response.data;
};

export const registerCustomer = async (firstName, lastName, email, password, confirmPassword) => {
  const response = await apiClient.post(
    "/v1/customer/register",
    {
      first_name: firstName,
      last_name: lastName,
      email: email,
      password: password,
      password_confirmation: confirmPassword,
    }
  );
  return response.data;
};
