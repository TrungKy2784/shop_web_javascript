import { useEffect, useState } from "react";
import apiBrand from "../../../api/apiBrand";
import { Link } from "react-router-dom";

function BrandList() {
    const [brands, setBrands] = useState([]);
    const [delBrandItem, setDelBrandItem] = useState(false);

    useEffect(() => {
        apiBrand.getAll().then(res => {
            try {
                const brandData = res.data.map((item) => {
                    return {
                        id: item.id,
                        name: item.attributes.brand_name,
                        add: item.attributes.address,
                        slug: item.attributes.slug,
                    };
                });
                setBrands(brandData);
            } catch (e) {
                console.log(e);
            }
        });
    }, [delBrandItem]);

    const delBrand = async (id) => {
        apiBrand.delBrandById(id).then(res => {
            try {
                alert("Xóa thành công");
                setDelBrandItem(prev => !prev);
            } catch (e) {
                console.log(e);
            }
        });
    };

    return (
        <div>
            <h1>Danh sách thương hiệu</h1>
            <Link className="btn btn-primary mb-3" to="/admin/addBrand">Thêm thương hiệu</Link>
            <table className="table table-striped table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Thương hiệu</th>
                        <th>Địa chỉ</th>
                        <th>Slug</th>
                        <th>Hành Động</th>
                    </tr>
                </thead>
                <tbody>
                    {brands.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.add}</td>
                            <td>{item.slug}</td>
                            <td>
                                <Link className="btn btn-success me-2" to={`/admin/editBrand/${item.id}`}>Sửa</Link>
                                <button className="btn btn-info" onClick={() => delBrand(item.id)}>Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default BrandList;
