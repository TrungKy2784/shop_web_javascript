import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import apiProduct from "../../../api/apiProduct";
import { imageURL } from "../../../api/config";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { BiEditAlt } from "react-icons/bi";
import { RiDeleteBin5Line } from "react-icons/ri";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [delProductItem, setDelProductItem] = useState(0);
    const [pages, setPages] = useState(1);
    const { page } = useParams(); // Destructure page from useParams
    const currentPage = parseInt(page);
    const limit = 5;

    useEffect(() => { 
        apiProduct.getProductPagination(currentPage, limit).then((res) => {
            try {
                const numberOfPages = Math.ceil(res.meta.pagination.total / res.meta.pagination.pageSize);
                setPages(numberOfPages);
                const productsData = res.data.map((item) => {
                    return {
                        id: item.id,
                        product_name: item.attributes.product_name,
                        slug: item.attributes.slug,
                        cat_name: item.attributes.category.data.attributes.category_name,
                        description: item.attributes.description,
                        is_on_sale: item.attributes.is_on_sale,
                        price: item.attributes.price,
                        sale_price: item.attributes.sale_price,
                        image: item.attributes.image.data.attributes.url,
                    }
                });
                setProducts(productsData);
                console.log("Product list: ", productsData);
            }catch (error) {
                console.log("Failed to fetch product list", error);
            }
        })
    }, [page, delProductItem]); 

    const delProduct = (id) => {
        apiProduct.delProductById(id).then((res) => {
            console.log(res);
            alert("Xóa sản phẩm thành công");
            setDelProductItem(id);
        }).catch((error) => {
            console.log(error);
        });
    }

    return (
        <div>
            <h1>ProductList</h1>
            <Link className="btn btn-primary mb-3" to="/admin/addproduct">Thêm sản phẩm</Link>
            <table className="table table-striped table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Hình ảnh</th>
                        <th>Tên sản phẩm</th>
                        <th>Danh mục</th>
                        <th>Đơn giá</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td><img src={imageURL+product.image} alt={product.product_name} style={{ width: "100px" }}/></td> {/* Corrected src attribute */}
                            <td>{product.product_name}</td>
                            <td>{product.cat_name}</td>
                            <td>{product.price}</td>
                            <td>
                                <Link to={`/admin/detailProduct/${product.slug}`} className="btn btn-outline-primary btn-sm"><MdOutlineRemoveRedEye /></Link>
                                <Link to={`/admin/editproduct/${product.slug}`} className="btn btn-outline-secondary btn-sm"><BiEditAlt /></Link>
                                <Link onClick={(e) => delProduct(product.id)} className="btn btn-outline-danger btn-sm"><RiDeleteBin5Line /></Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <ul className="pagination justify-content-center">
    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
        <Link className="page-link" to={`/admin/products/${page - 1}`} tabIndex="-1" aria-disabled="true">Previous</Link>
    </li>
    {
        Array.from(Array(pages).keys()).map((index) => (
            <li key={index} className={`page-item ${index + 1 === page ? 'active' : ''}`}>
                <Link className="page-link" to={`/admin/products/${index + 1}`}>{index + 1}</Link>
            </li>
        ))
    }
    <li className={`page-item ${page === pages ? 'disabled' : ''}`}>
        <Link className="page-link" to={`/admin/products/${page + 1}`}>Next</Link>
    </li>
            </ul>

        </div>
    );
}

export default ProductList;
