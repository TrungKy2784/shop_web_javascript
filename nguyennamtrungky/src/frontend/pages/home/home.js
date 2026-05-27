import React, { useEffect, useState } from "react";
import apiProduct from "../../../api/apiProduct";
import ProductItem from "../product/productItem";
import Slider from '../../partial/slider';
import './home.css';

function Home() {
  const [products, setProducts] = useState([]);
  const [promotionProducts, setPromotionProducts] = useState([]);

  // Fetch 5 newest products
  useEffect(() => {
    apiProduct.getNewest().then((res) => {
      try {
        const newProduct = res.data.map((product) => {
          return {
            id: product.id,
            name: product.attributes.product_name,
            price: product.attributes.price,
            sale: product.attributes.sale_price,
            isOnSale: product.attributes.is_on_sale,
            slug: product.attributes.slug,
            image: product.attributes.image.data.attributes.url,
          };
        });
        setProducts(newProduct);
      } catch (err) {
        console.log(err);
      }
    });
  }, []);

  // Fetch 5 promotion products
  useEffect(() => {
    apiProduct.getPromotion().then((res) => {
      try {
        const promotionProductData = res.data.map((product) => {
          return {
            id: product.id,
            name: product.attributes.product_name,
            price: product.attributes.price,
            sale: product.attributes.sale_price,
            isOnSale: product.attributes.is_on_sale,
            slug: product.attributes.slug,
            image: product.attributes.image.data.attributes.url,
          };
        });
        setPromotionProducts(promotionProductData);
      } catch (err) {
        console.log(err);
      }
    });
  }, []);

  return (
    <div className="layout-contact">
      <div className="slider">
        <Slider />
      </div>
      <div> 
        
      </div>
      <div className="row px-4 py-2 d-flex justify-content-between">
        <h2>Sản phẩm mới nhất</h2>
        {products.map((product, index) => (
          <ProductItem key={index} product={product} />
        ))}
        <div className="content-sale py-2">
          <h2 className="mb-4">
            Flash Sale
            <div className="spinner-grow text-primary ms-2" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </h2>
          {promotionProducts.map((product, index) => (
            <ProductItem key={index} product={product} />
          ))}
        </div>
      </div>
      <div className="banner py-4">
      <div className="container">
        <ul className="nav">
          <li className="nav-item px-2">
            <img src="banner1.webp" style={{ width: '616px' }} alt=""/>
          </li>
          <li className="nav-item px-2">
            <img src="banner2.webp" style={{ width: '616px' }} alt=""/>
          </li>
        </ul>
      </div>
    </div>
      <div className="news-section post_new py-4">
        <div className="container">
          <h2 className="mb-4">Tin tức mới nhất</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="news-card card h-100 px-3 py-3">
                <img
                  src="phoi-do-voi-form-relax-chuan-men.webp"
                  className="card-img-top"
                  alt="Phối đồ với quần relax chuẩn men"
                />
                <div className="card-body">
                  <p className="card-title">
                    <b>PHỐI ĐỒ VỚI QUẦN RELAX CHUẨN MEN</b>
                  </p>
                  <p><b>DÀNH CHO NAM</b></p>
                  <p className="card-text">
                    Tuy nhiên, form relax được biết đến là một form rộng
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="news-card card h-100 px-3 py-3">
                <img
                  src="quan-kaki-nu-thumb.webp"
                  className="card-img-top"
                  alt="Gợi ý 5 kiểu quần kaki dành cho nữ trẻ"
                />
                <div className="card-body">
                  <p className="card-title">
                    <b>GỢI Ý 5 KIỂU QUẦN KAKI DÀNH CHO NỮ TRẺ</b>
                  </p>
                  <p className="card-text">
                    Quần kaki nữ là một trong những item thoải mái
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="news-card card h-100 px-3 py-3">
                <img
                  src="sportswear-la-gi-chat-lieu-lam-n.webp"
                  className="card-img-top"
                  alt="Sportswear là gì? Chất liệu làm nên những bộ sportswear cao cấp"
                />
                <div className="card-body">
                  <p className="card-title">
                    <b>SPORTSWEAR LÀ GÌ? CHẤT LIỆU LÀM NÊN</b>
                  </p>
                  <p><b>NHỮNG BỘ SPORTSWEAR CAO CẤP</b></p>
                  <p className="card-text">
                    Nếu đã là một người đam mê thể thao, thích vận động...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
