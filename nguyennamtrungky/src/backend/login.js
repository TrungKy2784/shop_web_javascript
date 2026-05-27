import React, { useState, useContext } from 'react';
import apiUser from '../api/apiUser'; // Chỉnh sửa tên apiUser nếu cần thiết
import UserContext from '../frontend/context/userContext';
import { useNavigate } from 'react-router-dom';
import './loginAdmin.css'; // Chỉnh sửa đường dẫn tới file CSS nếu cần thiết

function LoginAdmin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { setLoggedInUsername, setIsAuthenticated } = useContext(UserContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            identifier: email,
            password: password,
        };
        try {
            const response = await apiUser.loginUser(data); // Sửa thành phương thức loginAdmin trong apiUser
            console.log(response);
            var user = response.data.user;
            localStorage.setItem('loggedInUsername', user);
            setLoggedInUsername(user);
            setIsAuthenticated(true);
            
            navigate("/admin"); // Chuyển hướng đến trang quản lý admin sau khi đăng nhập thành công

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="login-page">
            <h1>Login as Admin</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="identifier">Email</label>
                    <input id="identifier" type="text" onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className="form-group">
                    <button type="submit">Login</button>
                </div>
            </form>
        </div>
    )
}

export default LoginAdmin;
