import { useEffect, useState } from "react";
import apiOrder from "../../../api/apiOrder";
import { Link } from "react-router-dom";
import { MdOutlineRemoveRedEye } from "react-icons/md";

function OrderList() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        apiOrder.getAll().then(res => {
            try {
                const orderData = res.data.map((item) => {
                    return {
                        id: item.id,
                        phone: item.attributes.phone,
                        email: item.attributes.email,
                        address: item.attributes.address,
                    };
                });
                setOrders(orderData);
            } catch (e) {
                console.log(e);
            }
        });
    }, []);

    return (
        <div>
            <h1>Danh sách đơn hàng</h1>
            <table className="table table-striped table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Số điện thoại</th>
                        <th>Email</th>
                        <th>Địa chỉ</th>
                        <th>Hành Động</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.phone}</td>
                            <td>{item.email}</td>
                            <td>{item.address}</td>
                            <td>
                            <Link to={`/admin/detailOrder/${item.id}`} className="btn btn-outline-primary btn-sm"><MdOutlineRemoveRedEye /></Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default OrderList;
