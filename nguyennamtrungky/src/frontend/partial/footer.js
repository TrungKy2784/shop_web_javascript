import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Footer() {
    return (
        <footer className="section_footer bg-dark text-white pt-4">
            <div className="container">
                <div className="row">
                    <div className="col-md-4">
                        <h4 className="font-monospace">THÔNG TIN</h4>
                        <p className="font-monospace">Chúng tôi luôn trân trọng và mong đợi nhận được mọi ý kiến đóng góp từ khách hàng để có thể nâng cấp trải nghiệm dịch vụ và sản phẩm tốt hơn nữa.</p>
                        <div className="d-flex align-items-center mb-2">
                            <i className="fa-solid fa-location-dot me-2" style={{color: '#525456'}}></i>
                            <span className="font-monospace">425 Bưng Ông Thoàn, Phường Tăng Nhơn Phú B, Quận 9, TP. HCM</span>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                            <i className="fa-solid fa-phone-volume me-2" style={{color: '#525456'}}></i>
                            <span className="font-monospace">2004 2708</span>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                            <i className="fa-solid fa-paper-plane me-2" style={{color: '#525456'}}></i>
                            <span className="font-monospace">support@trungky.vn</span>
                        </div>
                    </div>
                    <div className="col-md">
                        <h4 className="font-monospace">CHÍNH SÁCH</h4>
                        <p className="font-monospace">Chính sách thành viên</p>
                        <p className="font-monospace">Chính sách vận chuyển</p>
                        <p className="font-monospace">Chăm sóc khách hàng</p>
                        <p className="font-monospace">Phương thức thanh toán</p>
                        <p className="font-monospace">Chính sách đổi trả / bảo hành</p>
                    </div>
                    <div className="col-md">
                        <h4 className="font-monospace">HƯỚNG DẪN</h4>
                        <p className="font-monospace">Denny Member</p>
                        <p className="font-monospace">Mua hàng dễ dàng</p>
                        <p className="font-monospace">Hợp tác nhượng quyền</p>
                        <p className="font-monospace">Hướng dẫn mua hàng online</p>
                        <p className="font-monospace">Hướng dẫn kiểm tra hạng thẻ thành viên</p>
                    </div>
                    <div className="col-md-3">
                        <h4 className="font-monospace">ĐĂNG KÝ NHẬN TIN</h4>
                        <div className="mb-2 position-relative">
                            <input type="email" className="form-control bg-dark text-white" id="exampleFormControlInput1" placeholder="Nhập địa chỉ email" />
                            <i className="fa-regular fa-envelope position-absolute" style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', color: '#b2bed2' }}></i>
                        </div>
                        <p className="font-monospace">Hình thức thanh toán:</p>
                        <p>
                            <i className="fa-brands fa-cc-visa py-2 px-2" style={{color: '#b2bed2'}}></i>
                            <i className="fa-regular fa-credit-card py-2 px-2" style={{color: '#b2bed2'}}></i>
                            <i className="fa-solid fa-money-check-dollar py-2 px-2" style={{color: '#b2bed2'}}></i>
                        </p>
                        <p className="font-monospace">Liên kết sàn:</p>
                        <p>
                            <i className="fa-brands fa-facebook py-2 me-3" style={{color: '#b2bed2'}}></i> 
                            <i className="fa-brands fa-instagram py-2 me-3" style={{color: '#b2bed2'}}></i>
                            <i className="fa-brands fa-github py-2" style={{color: '#b2bed2'}}></i>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
