import axios from "axios";

const axiosClient = axios.create({
   baseURL: "http://localhost:8080/api",
   timeout: 10000,
   headers: {
    "Content-Type": "application/json",
   },
});

//Request Interceptors
axiosClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => PromiseRejectionEvent.reject(error)
);

//Response Interceptors
axiosClient.interceptors.response.use(
    (response) => response,
    (error) =>{
        if(error.response?.status == 401){
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return PromiseRejectionEvent.reject(error);
    }
);
export default axiosClient;