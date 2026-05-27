import axiosInstance from "./axios";

const apiOrder = {
   
    
    getAll: () => {
        return axiosInstance.get("/orders").then((res) => res.data);
    },
    getAllDetail: () => {
        return axiosInstance.get(`/order-details`).then((res) => res.data);
    },
}

export default apiOrder;