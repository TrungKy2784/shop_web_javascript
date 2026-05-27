import { useContext, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import apiCategory from "../../api/apiCategory";
import apiBrand from "../../api/apiBrand";
import UserContext from '../context/userContext';

function Menu() {
    const { loggedInUsername } = useContext(UserContext);
    const [subMenu, setSubMenu] = useState([]);
    const [subMenu1, setSubMenu1] = useState([]);

    useEffect(() => {
        apiCategory.getAll().then((res) => {
            try {
                const menuData = res.data.map((item) => {
                    return {
                        id: item.id,
                        name: item.attributes.category_name,
                        slug: item.attributes.slug,
                        parent: item.attributes.parent_id
                    };
                });
                setSubMenu(menuData);
                console.log('Categories:', menuData);
            } catch (e) {
                console.log(e);
            }
        });

        apiBrand.getAll().then((res) => {
            try {
                const menuData1 = res.data.map((item) => {
                    return {
                        id: item.id,
                        name: item.attributes.brand_name,
                        slug: item.attributes.slug,
                        parent: item.attributes.parent_id
                    };
                });
                setSubMenu1(menuData1);
                console.log('Brands:', menuData1);
            } catch (e) {
                console.log(e);
            }
        });
    }, []);

    return (
        <div>
            <nav className="navbar navbar-expand-md navbar-light bg-light">
                <div className="container">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-center" id="navbarNavDropdown">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <NavLink className="nav-link" exact to="/">Trang chủ</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/about">Về chúng tôi</NavLink>
                            </li>
                            <li className="nav-item dropdown">
                                <NavLink className="nav-link dropdown-toggle" to="/products" id="productDropdown" role="button" aria-expanded="false">
                                    Sản phẩm
                                </NavLink>
                                <ul className="dropdown-menu" aria-labelledby="productDropdown">
                                    {subMenu.map((submenu, index) => {
                                        return (
                                            submenu.parent === 0 ? (
                                                <li className="dropdown-item" key={index}>
                                                    <NavLink className="nav-link" to={`/products-by-cat/${submenu.slug}`}>{submenu.name}</NavLink>
                                                    <ul>
                                                        {
                                                            subMenu.map((sub, idx) => {
                                                                return (
                                                                    sub.parent === submenu.id ? (
                                                                        <li key={idx}>
                                                                            <Link to={`/products-by-cat/${sub.slug}`} className="dropdown-item">{sub.name}</Link>
                                                                        </li>
                                                                    ) : null
                                                                );
                                                            })
                                                        }
                                                    </ul>
                                                </li>
                                            ) : null
                                        );
                                    })}
                                </ul>
                            </li>
                            <li className="nav-item dropdown">
                                <button className="nav-link btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Khách hàng
                                </button>
                                <ul className="dropdown-menu">
                                    <li><Link className="dropdown-item" to="/register">Đăng ký</Link></li>
                                    {
                                        loggedInUsername ? (
                                            <li><Link className="dropdown-item" to="/logout">Đăng xuất</Link></li>
                                        ) : (
                                            <li><Link className="dropdown-item" to="/login">Đăng nhập</Link></li>
                                        )
                                    }
                                </ul>
                            </li>
                            <li className="nav-item dropdown">
                                <NavLink className="nav-link dropdown-toggle" to="/brand" id="brandDropdown" role="button" aria-expanded="false">
                                    Brand
                                </NavLink>
                                <ul className="dropdown-menu" aria-labelledby="brandDropdown">
                                    {subMenu1.map((submenu1, index) => {
                                        return (
                                            submenu1.parent === 0 ? (
                                                <li className="dropdown-item" key={index}>
                                                    <NavLink className="nav-link" to={`/products-by-brand/${submenu1.slug}`}>{submenu1.name}</NavLink>
                                                    <ul>
                                                        {
                                                            subMenu1.map((sub, idx) => {
                                                                return (
                                                                    sub.parent === submenu1.id ? (
                                                                        <li key={idx}>
                                                                            <Link to={`/products-by-brand/${sub.slug}`} className="dropdown-item">{sub.name}</Link>
                                                                        </li>
                                                                    ) : null
                                                                );
                                                            })
                                                        }
                                                    </ul>
                                                </li>
                                            ) : null
                                        );
                                    })}
                                </ul>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/contact">Liên hệ</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Menu;
