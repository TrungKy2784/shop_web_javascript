import React, { useState } from 'react';
import apiUser from '../../../api/apiUser';
import { useNavigate } from 'react-router-dom';
import './register.css';

function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const user = {
                username: username,
                email: email,
                password: password,
                phone: phone,
                address: address
            };

            const response = await apiUser.createUser(user);
            console.log('Registration successful:', response);
            alert('Registration successful');
            navigate('/');
        } catch (error) {
            console.error('Registration error:', error);
            setError('Registration failed. Please check your details and try again.');
        }
    };

    return (
        <div className="register-container">
            <h2 className="register-heading">Đăng Ký Thành Viên</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit} className="register-form">
                <div className="form-group">
                    <label htmlFor="username" className="form-label">
                        Tên đăng nhập:
                    </label>
                    <input
                        type="text"
                        className="form-input"
                        id="username"
                        placeholder="Tên đăng nhập"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password" className="form-label">
                        Mật khẩu:
                    </label>
                    <input
                        type="password"
                        className="form-input"
                        id="password"
                        placeholder="Mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="address" className="form-label">
                        Địa chỉ:
                    </label>
                    <input
                        type="text"
                        className="form-input"
                        id="address"
                        placeholder="Địa chỉ"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email" className="form-label">
                        Email:
                    </label>
                    <input
                        type="email"
                        className="form-input"
                        id="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                        Điện thoại:
                    </label>
                    <input
                        type="text"
                        className="form-input"
                        id="phone"
                        placeholder="Điện thoại"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                </div>
                <button type="submit" className="btn-submit">Đăng ký</button>
            </form>
        </div>
    );
}

export default Register;
