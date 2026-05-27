import React, { useState, useEffect } from 'react';
import apiOrder from "../../../api/apiOrder";
import axios from 'axios';

const OrderDetails = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    apiOrder.getAllDetail().then(res => {
      try {
        const orderData = res.data.map((item) => {
          return {
            id: item.id,
            image: item.attributes.image, // Make sure this is the correct path
            price: item.attributes.price,
            product: item.attributes.product_name,
            qty: item.attributes.qty,
            amount: item.attributes.amount,
          };
        });
        setOrders(orderData);
      } catch (e) {
        console.log(e);
      }
    });
  }, []);

  return (
    <div className='container'> 
      <h1 className="text-info">Chi Tiết Đơn Hàng</h1>
      <div className='row'>
        <div className='col-md-4'>
          <div style={{ width: '400px' }}>
            <form>
              <div className="form-group">
                <label htmlFor="status">Trạng Thái Giao Hàng:</label>
                <select className="form-control" id="status" name="status">
                  <option value="0">Đang Giao Hàng</option>
                  <option value="1">Đã Giao Hàng</option>
                  <option value="2">Chưa Giao Hàng</option>
                </select>
              </div>
              <input type="submit" className="btn btn-primary" value="Update" />
            </form>
          </div>
        </div>
        <div className='col-md-8'>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Tên Món Hàng</th>
                <th>Đơn Giá</th>
                <th>Số Lượng</th>
                <th>Thành Tiền</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((item) => (
                <tr key={item.id}>
                  <td><img src={item.image} alt="Product Image" width="150" height="170" /></td>
                  <td>{item.product}</td>
                  <td>{item.price}</td>
                  <td>{item.qty}</td>
                  <td>{item.amount}</td>
                </tr>
              ))}
              <tr>
                <th colSpan="4">Tổng Cộng</th>
                <td>{orders.reduce((sum, item) => sum + item.amount, 0).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
