import { Link, Outlet} from "react-router-dom";
import UserContext from "../frontend/context/userContext";
import { useContext } from "react";
function IndexAdmin() {
  const { loggedInUsername } = useContext(UserContext);
  return (
    <div>
      <div className="p-5 bg-primary text-white text-center">
        <h1>Trang quản lý</h1>
      </div>
      <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
        <div className="container-fluid">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active" to="/admin">
                Trang chủ
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/admin/login">
              {loggedInUsername ? 
                (
                      <li><Link className="dropdown-item" to="/logout">Đăng xuất</Link></li>
                  ) : (
                      <li><Link className="dropdown-item" to="/admin/login">Đăng nhập</Link></li>
                )
              }
              </Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Danh sách quản lý
              </a>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/admin/category">
                    Danh mục
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/admin/products/1">
                    Sản phẩm
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/admin/user">
                    Người dùng
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/admin/brand">
                    Thương hiệu
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/admin/order">
                    Đơn hàng
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>
      <div className="container mt-5">
        <div className="row">
          <Outlet />
        </div>
      </div>
      <div className="mt-5 p-4 bg-dark text-white text-center">
        <p>Footer</p>
      </div>
    </div>
  );
}

export default IndexAdmin;
