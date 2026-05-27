import { useEffect, useState } from "react";
import apiCategory from "../../../api/apiCategory";
import { Link } from "react-router-dom";

function CategoryList() {
    const [categories, setCategories] = useState([]);
    const [delCategoryItem, setDelCategoryItem] = useState(false);

    useEffect(() => {
        apiCategory.getAll().then(res => {
            try {
                const categoryData = res.data.map((item) => {
                    return {
                        id: item.id,
                        name: item.attributes.category_name,
                        parent_id: item.attributes.parent_id,
                        slug: item.attributes.slug,
                    };
                });
                setCategories(categoryData);
            } catch (e) {
                console.log(e);
            }
        });
    }, [delCategoryItem]);

    const delCategory = async (id) => {
        apiCategory.delCategoryById(id).then(res => {
            try {
                alert("Xóa thành công");
                setDelCategoryItem(prev => !prev);
            } catch (e) {
                console.log(e);
            }
        });
    };

    return (
        <div>
            <h1>Danh sách danh mục</h1>
            <Link className="btn btn-primary mb-3" to="/admin/addCategory">Thêm danh mục</Link>
            <table className="table table-striped table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Danh Mục</th>
                        <th>Danh Mục Cha</th>
                        <th>Slug</th>
                        <th>Hành Động</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>
                                {categories.find(category => category.id === item.parent_id)?.name || ""}
                            </td>
                            <td>{item.slug}</td>
                            <td>
                                <Link className="btn btn-success me-2" to={`/admin/editCategory/${item.id}`}>Sửa</Link>
                                <button className="btn btn-info" onClick={() => delCategory(item.id)}>Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CategoryList;
