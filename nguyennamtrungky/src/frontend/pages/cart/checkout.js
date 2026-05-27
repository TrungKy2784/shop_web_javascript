import React, { useContext } from "react";
import UserContext from "../../context/userContext";
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from "react-redux";
import { FaUser, FaEnvelope, FaPhone, FaHome, FaStickyNote, FaShoppingCart, FaSignInAlt } from 'react-icons/fa';

function Checkout() {
    const { loggedInUsername } = useContext(UserContext);
    const getDataCart = useSelector((state) => state.cart.carts);
    const totalAmount = useSelector((state) => state.cart.totalAmount);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Xử lý logic thanh toán ở đây
        // Sau khi xử lý xong, chuyển hướng tới trang "Cảm ơn"
        navigate("/thank-you");
    };

    return (
        loggedInUsername ? (
            <div className="container mt-4">
                <h1 className="mb-4"><FaShoppingCart /> Thanh toán</h1>
                <div className="row">
                    <div className="col-md-6 mb-4">
                        <h3><FaUser /> Thông tin khách hàng</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="UserName" className="form-label">Họ và tên</label>
                                <input type="text" className="form-control" placeholder="Nhập họ và tên" value={loggedInUsername.username} readOnly />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputEmail1" className="form-label"><FaEnvelope /> Email</label>
                                <input type="email" className="form-control" aria-describedby="emailHelp" placeholder="Nhập email" value={loggedInUsername.email} readOnly />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="phone" className="form-label"><FaPhone /> Số điện thoại</label>
                                <input type="text" className="form-control" placeholder="Nhập số điện thoại" value={loggedInUsername.phone} readOnly />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="address" className="form-label"><FaHome /> Địa chỉ</label>
                                <input type="text" className="form-control" placeholder="Nhập địa chỉ" value={loggedInUsername.address} readOnly />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="note" className="form-label"><FaStickyNote /> Ghi chú</label>
                                <textarea className="form-control" placeholder="Nhập ghi chú" />
                            </div>
                            <button type="submit" className="btn btn-primary">Thanh toán</button>
                        </form>
                    </div>
                    <div className="col-md-6 mb-4">
                        <h3><FaShoppingCart /> Thông tin đơn hàng</h3>
                        <table className="table table-bordered">
                            <thead>
                                <tr>
                                    <th scope="col">Tên sản phẩm</th>
                                    <th scope="col">Giá</th>
                                    <th scope="col">Số lượng</th>
                                    <th scope="col">Thành tiền</th>
                                </tr>
                            </thead>
                            <tbody>
                                {getDataCart.map((e, index) => (
                                    <tr key={index}>
                                        <td>{e.name}</td>
                                        <td>{e.price.toLocaleString()}</td>
                                        <td>{e.quantity}</td>
                                        <td>{(e.price * e.quantity).toLocaleString()}</td>
                                    </tr>
                                ))}
                                <tr>
                                    <th colSpan="3">Tổng tiền</th>
                                    <th>{totalAmount.toLocaleString()}</th>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        ) : (
            <div className="container text-center mt-4">
                <h1>Bạn cần đăng nhập để thanh toán</h1>
                <Link to="/login" className="btn btn-info text-white mt-3">
                    <FaSignInAlt /> Đăng nhập
                </Link>
            </div>
        )
    );
}

export default Checkout;
