import React, {useState, useEffect} from "react";
import { useParams } from "react-router-dom";
import apiProduct from "../../../api/apiProduct";
import ProductItem from "../product/productItem";

const ProductsByBrand = () =>{
    const {slug} = useParams();
    const [productsByBrand, setProductsByBrand] = useState([]);

    useEffect(() => {
        apiProduct.getProductByBrandSlug(slug).then((res) => {
            try {
                const data = res.data;
                const products = data.map((item) => {
                    return {
                        id: item.id,
                        name: item.attributes.product_name,
                        sale: item.attributes.sale_price,
                        isOnSale: item.attributes.is_on_sale,
                        price: item.attributes.price,
                        slug: item.attributes.slug,
                        image: item.attributes.image.data.attributes.url,
                    }
                });
                console.log(products);
                setProductsByBrand(products);
            } catch (e) {
                console.log("Error: ",e);
            }
        });
    }, [productsByBrand]);
    return(
        <div className="row px-5 products py-5">
            <h1>Sản phẩm của thương hiệu</h1>
            {
                productsByBrand.map((product, index) => {
                    return (
                        <ProductItem key={index} product={product} />

                    )
                })
            }
        </div>
    );
}
export default ProductsByBrand;