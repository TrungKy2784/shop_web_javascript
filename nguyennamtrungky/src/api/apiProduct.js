import axiosInstance from "./axios";

const apiProduct = {
    //Lấy tất cả sản phẩm
    getAll: () => {
        return axiosInstance.get("/products?populate=*").then((res) => res.data );
    },
    getNewest: ()=>{
        return axiosInstance.get("/products?sort[0]=createdAt:desc&pagination[limit]=4&populate=*").then((res)=>res.data);
    },
    getPromotion: ()=>{
        return axiosInstance.get("/products?filters[is_on_sale][$eq]=true&pagination[limit]=4&populate=*").then((res)=>res.data);
    },
    //detail
    getDetailProductBySlug: (slug)=>{
        return axiosInstance.get(`/products?filters[slug][$eq]=${slug}&populate=*`).then((res)=>res.data);
    },
    getProductByCatSlug: (slug)=>{
        return axiosInstance.get(`/products?filters[category][slug][$eq]=${slug}&populate=*`).then((res) => res.data);
    },
    getProductByBrandSlug: (slug)=>{
        return axiosInstance.get(`/products?filters[brand][slug][$eq]=${slug}&populate=*`).then((res) => res.data);
    },
    // lay san pham theo thuong hieu 


    //lay san pham phan trang 
    getProductPagination: (page, limit) => {
        return axiosInstance.get(`/products?pagination[page]=${page}&pagination[pageSize]=${limit}&populate=*`).then((res) => res.data);
    },
    //them san pham
    createProduct: (data) => {
        return axiosInstance.post("/products", data);
    },
    //sua san pham
    updateProduct: (id, data) => {
        return axiosInstance.put(`/products/${id}`, data);
    },
    //xoa san pham
    delProductById: (id) => {
        return axiosInstance.delete(`/products/${id}`);
    },
}

export default apiProduct;