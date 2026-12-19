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

        console.log("API Request:", config.method, config.url);

        return config;

    },

    (error) => {

        return Promise.reject(error);

    }

);


// Response Interceptor

api.interceptors.response.use(

    (response) => {

        console.log("API Response:", response.status);

        return response;

    },

    (error) => {

        console.log("API Error:", error.message);

        return Promise.reject(error);

    }

);
export default  api;