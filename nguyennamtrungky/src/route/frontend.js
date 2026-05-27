import Home from "../frontend/pages/home/home";
import About from "../frontend/pages/about/about";
import Contact from "../frontend/pages/contact/contact";
import NotFound from "../frontend/pages/notFound";
import Products from "../frontend/pages/product/products";
import ProductDetail from "../frontend/pages/product/productDetail";
import ProductsByCat from "../frontend/pages/product/productsByCat";
import Register from "../frontend/pages/user/register";
import LoginUser from "../frontend/pages/user/login";
import LogoutUser from "../frontend/pages/user/logout";
import Cart from "../frontend/pages/cart/cart";
import Checkout from "../frontend/pages/cart/checkout";
import Brand from "../frontend/pages/brand/brand";
import ProductsByBrand from "../frontend/pages/brand/productByBrand";
import ThankYou from "../frontend/pages/cart/ThankYou";


const FrontendRoute = [
    {'path': '/', 'component': Home},
    {'path': '/about', 'component': About},
    {'path': '/contact', 'component': Contact},
    {'path': '/products', 'component': Products},
    {'path': '/product-detail/:slug', 'component': ProductDetail},
    {'path': '/products-by-cat/:slug', 'component': ProductsByCat},
    {'path': '/brand', 'component': Brand},
    {'path': '/products-by-brand/:slug', 'component': ProductsByBrand},
    {'path': '/register', 'component': Register},
    {'path': '/login', 'component': LoginUser},
    {'path': '/logout', 'component': LogoutUser},
    {'path': '/cart', 'component': Cart},
    {'path': '/checkout', 'component': Checkout},
    {'path': '/thank-you', 'component': ThankYou},

    {'path': '*', 'component': NotFound },
];

export default FrontendRoute;