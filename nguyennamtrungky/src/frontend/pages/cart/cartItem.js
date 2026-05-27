import {imageURL} from "../../../api/config";
import { FaTrash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { REMOVE } from "../../../redux/action/cartAction";
function CartItem(props){
    const dispatch = useDispatch();
    const removeItem = (item) => {
        dispatch(REMOVE(item));
    };
    return(
        <tr>
            <td><img src={imageURL+props.item.image}alt="anh" style={{ width: "100px" }}></img></td>
            <td>{props.item.name}</td>
            <td>{props.item.price}</td>
            <td>{props.item.quantity}</td>
            <td>{props.item.price*props.item.quantity}</td>
            <td><button type="button"className="btn btn-danger " onClick={() => removeItem(props.item)}><FaTrash></FaTrash></button></td>
        </tr>
    );
}
export default CartItem;