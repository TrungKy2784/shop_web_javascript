import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import apiProduct from "../../../api/apiProduct";
import { imageURL } from "../../../api/config";
import { useDispatch } from "react-redux";
import { ADD } from "../../../redux/action/cartAction";
import { FaCartPlus, FaStar } from "react-icons/fa";
import "./productDetail.css";

function ProductDetail() {
    const { slug } = useParams();
    const [ProductDetail, setProductDetail] = useState([]);
    const [amountItem, setAmountItem] = useState(1);

    const dispatch = useDispatch();
    useEffect(() => {
        apiProduct.getDetailProductBySlug(slug).then((res) => {
            try {
                const productAttributes = res.data[0].attributes;
                const product = {
                    id: res.data[0].id,
                    name: productAttributes.product_name,
                    price: productAttributes.price,
                    sale: productAttributes.sale_price,
                    isOnSale: productAttributes.is_on_sale,
                    slug: productAttributes.slug,
                    image: productAttributes.image.data.attributes.url,
                    description: productAttributes.description,
                };
                setProductDetail(product);
                console.log(product);
            } catch (err) {
                console.log("Error: ", err.message);
            }
        });
    }, [slug]);

    const handleAddToCart = (amountItem) => {
        const product = {
            ...ProductDetail,
            amount: amountItem,
        };
        dispatch(ADD(product));
    };

    return (
        <div>
            <h1 className="text-center py-4 font-monospace">Chi Tiết Sản Phẩm</h1>
            <div className="row px-5 my-5 font-monospace">
                <div className="col-md-5 px-5">
                    <img
                        src={imageURL + ProductDetail.image}
                        alt={ProductDetail.name}
                        className="imageChange"
                    ></img>
                </div>
                <div className="col-md-7 detail">
                    <h3 className="py-2">{ProductDetail.name}</h3>
                    <div className="price-section mb-4">
                        {ProductDetail.isOnSale === true ? (
                            <>
                                <h5 className="price">
                                    Giá: <span className="original-price">{ProductDetail.price}$</span>
                                </h5>
                                <h5 className="sale">Giảm giá: {ProductDetail.sale}$</h5>
                            </>
                        ) : (
                            <h5 className="price">Giá: {ProductDetail.price}$</h5>
                        )}
                    </div>
                    <div className="mb-4">
                        <div className="text-info mr-2">
                            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                        </div>
                        <small className="px-3">5657 view</small>
                    </div>
                    <div className="mb-4">
                        <h5>Mô tả:</h5>
                        <p>{ProductDetail.description}</p>
                    </div>
                    <form>
                        <div className="form-group">
                            <label htmlFor="voucher">Chọn voucher:</label>
                            <select className="form-control" id="voucher">
                                <option value="">Chọn voucher</option>
                                <option value="voucher1">Voucher 1 - Giảm 10%</option>
                                <option value="voucher2">Voucher 2 - Miễn phí vận chuyển</option>
                            </select>
                        </div>
                    </form>
                    <div className="row mb-3">
                        <div className="col-md-2 py-2">
                            <label htmlFor="quantity">Số lượng:</label>
                        </div>
                        <div className="col-md-3 py-2">
                            <input
                                type="number"
                                className="form-control"
                                id="quantity"
                                value={amountItem}
                                onChange={(e) => setAmountItem(e.target.value)}
                            />
                        </div>
                        <div className="col-md-7 py-2">
                            <button
                                type="button"
                                className="btn btn-info btn-buy-now"
                                onClick={() => handleAddToCart(amountItem)}
                            >
                                <FaCartPlus /> Thêm vào giỏ
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;
