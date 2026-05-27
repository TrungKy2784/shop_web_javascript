import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './header.css';
import Menu from './menu';
import UserContext from '../context/userContext';
import { useSelector } from 'react-redux';

function Header() {
    const { loggedInUsername } = useContext(UserContext);
    const getData = useSelector((state) => state.cart.carts)

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-2">
                    <Link to="/">
                        <img src="logo.webp" className="img-fluid" alt="Logo" />
                    </Link>
                </div>
                <div className="col-md-5">
                    <Menu />
                </div>
                <div className="col-md-5 py-2">
                    <div className="d-flex align-items-center">
                        <div className="InputContainer flex">
                            <input placeholder="Search.." id="input" className="input form-control" name="text" type="text"/>
                        </div>
                        <ul className="nav">
                            <li className="nav-item px-2 position-relative">
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </li>
                            <li className="nav-item px-2 position-relative">
                                <i className="fa-regular fa-user"></i>
                                <span className="badge text-black">
                                    {loggedInUsername?.username || "Guest"}
                                </span>
                            </li>
                            <li className="nav-item px-2 position-relative">
                                <i className="fa-regular fa-heart"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    0
                                    <span className="visually-hidden">unread messages</span>
                                </span>
                            </li>
                            <li className="nav-item px-2 position-relative">
                                <i className="fa-regular fa-bell"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    3
                                    <span className="visually-hidden">unread messages</span>
                                </span>
                            </li>
                            <li className="nav-item px-2 position-relative">
                                <Link to="/cart"><i className="fa-solid fa-bag-shopping"></i></Link>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                   {getData.length}
                                    <span className="visually-hidden">unread messages</span>
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;
