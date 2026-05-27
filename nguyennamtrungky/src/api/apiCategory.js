import axiosInstance from "./axios";

const apiCategory = {

    //Lay tat ca danh muc
    getAll: () => {
        return axiosInstance.get("/categories").then((res) => res.data);
    },
    //them danh muc
    createCategory: (category) => {
        return axiosInstance.post("/categories", category).then((res) => res.data);
    },
    //api lay 1 danh muc 
    getCategoryById: (id) => {
        return axiosInstance.get(`/categories/${id}`);
    },
    //api sua danh muc
    editCategory: (id, category) => {
        return axiosInstance.put(`/categories/${id}`, category);
    },
    //api xoa danh muc
    delCategoryById: (id) => {
        return axiosInstance.delete(`/categories/${id}`);
    },
};

export default apiCategory;