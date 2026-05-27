import React, { useState, useEffect } from "react";
import apiCategory from "../../../api/apiCategory";
import { useParams, useNavigate } from "react-router-dom";
import slug from "slug"; 

function CategoryEdit() {
    const { id } = useParams();
    const [catName, setCatName] = useState("");
    const [parentID, setParentID] = useState(0);
    const [categories, setCategories] = useState([]);
    const [status, setStatus] = useState("0");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const res = await apiCategory.getCategoryById(id);
                const categoryData = res.data.data.attributes;
                setCatName(categoryData.category_name);
                setParentID(categoryData.parent_id);
                setStatus(categoryData.status);
            } catch (e) {
                console.log(e);
            }
        };

        fetchCategory();
    }, [id]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await apiCategory.getAll();
                const categoryData = res.data.map((item) => {
                    return {
                        id: item.id,
                        name: item.attributes.category_name,
                        parent_id: item.attributes.parent_id,
                    };
                });
                setCategories(categoryData);
            } catch (e) {
                console.log(e);
            }
        };

        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const category = {
            category_name: catName,
            parent_id: parseInt(parentID),
            slug: slug(catName),
            status: status
        };
        try {
            const response = await apiCategory.editCategory(id, { data: category });
            alert("Sửa thành công");
            navigate("/admin/category");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container">
            <h1>Sửa danh mục</h1>
            <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
                <div className="form-group">
                    <label htmlFor="category_name">Tên danh mục</label>
                    <input
                        type="text"
                        className="form-control"
                        name="category_name"
                        value={catName}
                        onChange={(e) => setCatName(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="parent_id">Danh mục cha</label>
                    <select
                        className="form-control"
                        name="parent_id"
                        value={parentID}
                        onChange={(e) => setParentID(e.target.value)}
                    >
                        <option value="0">Không có danh mục cha</option>
                        {categories.map((item, index) => (
                            <option key={index} value={item.id}>{item.name}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="slug">Slug</label>
                    <input
                        type="text"
                        className="form-control"
                        name="slug"
                        value={slug(catName)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="status">Trạng thái</label>
                    <select
                        className="form-control"
                        name="status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="0">Không hiển thị</option>
                        <option value="1">Hiển thị</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary mt-3">
                    Sửa danh mục
                </button>
            </form>
        </div>
    );
}

export default CategoryEdit;
