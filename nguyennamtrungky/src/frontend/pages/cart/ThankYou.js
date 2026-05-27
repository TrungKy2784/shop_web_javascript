import React from "react";
import { Link } from "react-router-dom";

function ThankYou() {
    return (
        <div className="container text-center mt-4">
            <h1>Cảm ơn bạn đã mua hàng!</h1>
            <p>Đơn hàng của bạn đã được xử lý thành công.</p>
            <Link to="/" className="btn btn-primary mt-3">Quay về trang chủ</Link>
        </div>
    );
}

export default ThankYou;
