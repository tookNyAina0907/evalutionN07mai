import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8000/api",
});

const apiAdmin = axios.create({
  baseURL: "http://localhost:8000/api/admin/",
});

export default apiClient;