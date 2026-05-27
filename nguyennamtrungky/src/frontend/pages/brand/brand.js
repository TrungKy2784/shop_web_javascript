import React, {useEffect, useState } from "react";
import apiProduct from "../../../api/apiProduct";
import ProductItem from "../product/productItem";

function Brand() {
    const [products, setProducts] = useState([]);

    
    useEffect(() => {
        apiProduct.getAll().then((res) => {
            try {
                //console.log("res: ", res.data);
                const productData = res.data.map((product) =>{
                    return {
                        id: product.id,
                        name: product.attributes.product_name,
                        price: product.attributes.price,
                        sale: product.attributes.sale_price,
                        isOnSale: product.attributes.is_on_sale,
                        slug: product.attributes.slug,
                        image: product.attributes.image.data.attributes.url,
                    };
                });
                console.log("productData: ", productData );
                setProducts(productData);
                
            }
            catch (err) {
                console.log("Error: ", err.message);
            }
        });
    }, []);

    return (
        <div>
            <div className="product py-4">
                <div className="container">
                    <div className="row">
                        <img src="hecoletion.jpg" alt="Banner Collection" />
                    </div>
                </div>
            </div>
            <div className="container" style={{ position: 'relative' }}>
                <h1 className="title-page font-monospace">
                    <span>Sản phẩm của các thương hiệu</span>
                    
                </h1>  
                    <div className="row">
                        
                        {
                            products.map((product, index) => {
                                return (
                                    <ProductItem key={index} product={product} />
                                );

                            })
                        }
                        
                    </div>
                </div>
                <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-center">
                        <li className="page-item disabled">
                            <a className="page-link">Previous</a>
                        </li>
                        <li className="page-item"><a className="page-link" href="#">1</a></li>
                        <li className="page-item"><a className="page-link" href="#">2</a></li>
                        <li className="page-item"><a className="page-link" href="#">3</a></li>
                        <li className="page-item">
                            <a className="page-link" href="#">Next</a>
                        </li>
                    </ul>
                </nav>
            </div>

    );
}

export default Brand;
