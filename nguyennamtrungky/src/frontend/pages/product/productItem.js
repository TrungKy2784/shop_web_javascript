import React from "react";
import { NavLink } from "react-router-dom";
import { imageURL } from "../../../api/config";
import './productItem.css'; // Import the CSS file

function ProductItem(props) {
    const addToCart = (product) => {
        console.log(`${product.name} added to cart`);
        alert(`${product.name} đã được thêm vào giỏ hàng!`);
    };
    console.log(props);

    return (
        <div className="col-md-3 product-item">
            <div className="card px-4 py-3">
                <NavLink to={`/product-detail/${props.product.slug}`}>
                    <img 
                        src={imageURL + props.product.image} 
                        alt={props.product.name} 
                        className="product-image"
                    />
                    <div className="card-body">
                        <p className="card-title mb-2 product-name">{props.product.name}</p>
                        <p className="">
                            <span className="price-regular text-success px-2">
                                {props.product.price}$
                            </span>
                            {props.product.isOnSale === true && (
                                <span className="price-sale text-danger">
                                    {props.product.sale}$ 
                                    <i className="fa-solid fa-tag text-danger me-2">
                                        <span className="fw-bold">-43</span>
                                        <i className="fa-solid fa-percent"></i>
                                    </i>
                                </span>
                            )}
                        </p>
                    </div>
                </NavLink>
            </div>
        </div>
    );
}

export default ProductItem;
