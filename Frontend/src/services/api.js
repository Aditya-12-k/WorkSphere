import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api/v1",
    timeout: 10000,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});
// Request Interceptor


api.interceptors.request.use(
    (config) => {
        const organizationId = localStorage.getItem("currentOrganizationId");

       

        if (organizationId) {
            config.headers["x-organization-id"] = organizationId;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
export default  api;