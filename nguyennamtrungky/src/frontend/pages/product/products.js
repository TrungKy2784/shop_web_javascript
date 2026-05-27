import React, {useEffect, useState } from "react";
import apiProduct from "../../../api/apiProduct";
import ProductItem from "./productItem";


function Products() {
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
                        <img src="banner_collection.webp" alt="Banner Collection" />
                    </div>
                </div>
            </div>
            <div className="container" style={{ position: 'relative' }}>
                <h1 className="title-page">
                    <span>Tất cả sản phẩm</span>
                    
                </h1>
                <div class="row">
			    <aside class="dqdt-sidebar sidebar col-md-2 ">
                    <div class="aside-content aside-content-menu">
                        <div class="title-head">
                            Danh mục sản phẩm
                        </div>
                            <nav class="nav-category">
                                <ul class="nav navbar-pills">
                                    <li class="nav-item relative ">
                                        <a title="Áo" class="nav-link" href="/products-by-cat/ao">Áo</a>
                                    </li>
                                    <li class="nav-item relative ">
                                        <a title="Quần" class="nav-link" href="/products-by-cat/quan">Quần</a>
                                    </li>
                                    <li class="nav-item relative ">
                                        <a title="Giày & Phụ Kiện" class="nav-link" href="/products-by-cat/giay-phu-kien">Giày & Phụ Kiện </a>
                                    </li>
                                    <li class="nav-item relative ">
                                        <a title="Collection" class="nav-link" href="products-by-cat/collection">Collection </a>
                                    </li>
                                    <li class="nav-item relative ">
                                        <a title="Best seller" class="nav-link" href="products-by-cat/best-saler">Best saler</a>
                                    </li>
                                </ul>
                        </nav>
                        <div class="title-head">
                            Các thương hiệu
                        </div>
                        <nav class="nav-category">
                                <ul class="nav navbar-pills">
                                    <li class="nav-item relative ">
                                        <a title="LuxeMara" class="nav-link" href="products-by-brand/luxe-mara">LuxeMara</a>
                                    </li>
                                    <li class="nav-item relative ">
                                        <a title="UrbanChic" class="nav-link" href="products-by-brand/urban-chic">UrbanChic</a>
                                    </li>
                                    <li class="nav-item relative ">
                                        <a title="VivaModa" class="nav-link" href="products-by-brand/viva-moda">VivaModa</a>
                                    </li>
                                    <li class="nav-item relative ">
                                        <a title="AuraStyle" class="nav-link" href="products-by-brand/aura-style">AuraStyle </a>
                                    </li> 
                                </ul>
                        </nav>
                    </div>
                </aside>
                <div class="col-md-10 ">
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
        </div>
    );
}

export default Products;
