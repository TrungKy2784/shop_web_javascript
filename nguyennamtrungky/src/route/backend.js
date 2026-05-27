import IndexAdmin from "../backend";
import CategoryList from "../backend/pages/category/list";
import CategoryAdd from "../backend/pages/category/add";
import CategoryEdit from "../backend/pages/category/edit";
import ProductList from "../backend/pages/products/list";
import ProductAdd from "../backend/pages/products/add";
import ProductDetail from "../backend/pages/products/detail";
import ProductEdit from "../backend/pages/products/edit";
import UserList from "../backend/pages/user/list";
import BrandList from "../backend/pages/brand/list";
import BrandAdd from "../backend/pages/brand/add";
import BrandEdit from "../backend/pages/brand/edit";
import OrderList from "../backend/pages/order/list";
import OrderDetail from "../backend/pages/order/detail";
import LoginAdmin from "../backend/login";
import UserDetail from "../backend/pages/user/detail";


const BackendRoute = [

    { 'path': '/admin/login', 'component': LoginAdmin },
    { 'path': '/admin/category', 'component': CategoryList },
    { 'path': '/admin/addCategory', 'component': CategoryAdd },
    { 'path': '/admin/editCategory/:id', 'component': CategoryEdit },
    { 'path': '/admin/products/:page', 'component': ProductList },
    { 'path': '/admin/addproduct', 'component': ProductAdd },
    { 'path': '/admin/editProduct/:slug', 'component': ProductEdit },
    { 'path': '/admin/detailProduct/:slug', 'component': ProductDetail },
    { 'path': '/admin/user', 'component': UserList },
    { 'path': '/admin/detailUser/:id', 'component': UserDetail},
    { 'path': '/admin/brand', 'component': BrandList },
    { 'path': '/admin/addBrand', 'component': BrandAdd },
    { 'path': '/admin/editBrand/:id', 'component': BrandEdit },
    { 'path': '/admin/order', 'component': OrderList },
    { 'path': '/admin/detailOrder/:id', 'component': OrderDetail },



];

export default BackendRoute;