import apiBrand from "../../../api/apiBrand";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function BrandAdd() {
    const [brandName, setBrandName] = useState("");
    const [add, setAddress] = useState("");
    const [slug, setSlug] = useState("");
    const [brands, setBrands] = useState([]);
    const navigate = useNavigate();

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
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const brand = {
            brand_name: brandName,
            address: add,
            slug: slug,
        };
        try {
            const response = await apiBrand.createBrand({ data: brand });
            alert("Thêm thành công");
            navigate("/admin/brand");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container">
            <h1>Thêm thương hiệu</h1>
            <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
                <div className="form-group">
                    <label htmlFor="brand_name">Tên thương hiệu</label>
                    <input type="text" className="form-control" name="brand_name" value={brandName} onChange={(e) => setBrandName(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="address">Địa chỉ</label>
                    <input type="text" className="form-control" name="address" value={add} onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="slug">Slug</label>
                    <input type="text" className="form-control" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary mt-3">Thêm thương hiệu</button>
            </form>
        </div>
    );
}

export default BrandAdd;
