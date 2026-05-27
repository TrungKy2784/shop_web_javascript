import './cart.css';
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import CartItem from "./cartItem";
import { TOTAL, CLEAR } from '../../../redux/action/cartAction';
import { Link } from 'react-router-dom';


function Cart() {
    const getDataCart=useSelector((state)=>state.cart.carts);
    const dispatch = useDispatch();
    dispatch(TOTAL());

    const clearCart = () => {
      dispatch(CLEAR());
    };

    const totalAmount=useSelector((state)=> state.cart.totalAmount);
    console.log("getDataCart: ",getDataCart);
    return(
		<div className="empty-cart font-monospace">
			<h3>GIỎ HÀNG</h3>
      <div className="cart-icon">
        {/* Your shopping cart icon here */}
      </div>
      <p>Không có sản phẩm nào trong giỏ hàng của bạn</p>
      <table className="table table-bordered">
          <tr>
            <th>Hình ảnh</th>
            <th>Tên sản phẩm</th>
            <th>Đơn giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
            <th>Xóa</th>
          </tr>
          {
            getDataCart.map((e)=>{
              return(
                <CartItem item={e} />
              )
            })
          }
          <tr><th colSpan={4}>Tổng tiền</th><th colSpan={2}>{totalAmount}</th></tr>

        </table>
        <button type="button" className="btn btn-danger me-1" onClick={clearCart}>Xóa giỏ hàng</button>
        <button type="button" className="btn btn-info"><Link to="/checkout" className='text-white text-decoration-none'>Tiến hành thanh toán</Link></button>
    </div>
    );
}

export default Cart;