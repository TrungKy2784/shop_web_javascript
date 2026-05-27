import axiosInstance from "./axios";

const apiBrand = {
    // lay tat ca thuong hieu
    getAll: () => {
        return axiosInstance.get("/brands").then((res) => res.data);
    },
    createBrand: (brand) => {
        return axiosInstance.post("/brands", brand).then((res) => res.data);
    },
    editBrand: (id, brand) => {
        return axiosInstance.put(`/brands/${id}`, brand);
    },
    delBrandById: (id) => {
        return axiosInstance.delete(`/brands/${id}`);
    },
    getBrandById: (id) => {
        return axiosInstance.get(`/brands/${id}`);
    },
}

export default apiBrand;