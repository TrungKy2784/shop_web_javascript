function Contact() {
    return (
        <div className="layout-contact py-4" style={{ backgroundColor: '#FFFFF3' }}>
            <div className="container">
                <div className="row">
                    <div className="col-md-4 font-monospace">
                        <div className="contact py-2">
                            <h4>
                                Cửa hàng
                            </h4>
                            <div className="info-contact">
                                <div className="group-address">
                                    <ul>
                                        <li> 
                                            <div className="info">
                                                <b>Địa chỉ </b>
                                                <span>
                                                    425 Bưng Ông Thoàn, Phường Tăng Nhơn Phú B, Quận 9, TP. HCM
                                                </span>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="info">
                                                <b>Thời gian làm việc </b>
                                                <span>
                                                    8h - 22h<br/>
                                                    Từ thứ 2 đến chủ nhật
                                                </span>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="info">
                                                <b>Hotline: </b>
                                                <a title="190056750" href="tel:190056750">190056750</a>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="info">
                                                <b>Email: </b>
                                                <a title="trungkynguyen2004@gmail.com" href="mailto:trungkynguyen2004@gmail.com">trungkynguyen2004@gmail.com</a>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="form-contact col-md-6 py-2">
                        <h4>
                            Liên hệ với chúng tôi
                        </h4>
                        <span className="content-form">
                            Nếu bạn có thắc mắc gì, có thể gửi yêu cầu cho chúng tôi, và chúng tôi sẽ liên lạc lại với bạn sớm nhất có thể .
                        </span>
                        <div className="mb-3 py-2">
                            <div className="input-group mb-3">
                                <span className="input-group-text" id="basic-addon1">Họ và tên</span>
                                <input type="text" className="form-control" aria-describedby="basic-addon1"/>
                            </div>
                            <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="Email"/><br/>
                            <input type="phone" className="form-control" id="exampleFormControlInput1" placeholder="Phone"/>
                            <div className="py-3">
                                <textarea className="form-control" id="exampleFormControlTextarea1" rows="3" placeholder="Nội dung"></textarea>
                            </div>
                            <div className="col-12 py-3">
                                <button className="btn btn-primary" type="submit">Gửi thông tin</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
