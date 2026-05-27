import loginUser from "../frontend/pages/user/login";
import axiosInstance from "./axios";

const apiUser = {
    createUser: (data) => {
        return axiosInstance.post("/auth/local/register", data);
    },

    loginUser: (data) => {
        return axiosInstance.post("/auth/local", data);
    },
    
    getAll: () => {
        return axiosInstance.get("/users").then((res) => res.data);
    },
    getUserById: (id) => {
        return axiosInstance.get(`/users/${id}`);
    },
}

export default apiUser;