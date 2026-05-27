import React, { useState, useEffect } from "react";
import apiBrand from "../../../api/apiBrand";
import { useParams, useNavigate } from "react-router-dom";
import slug from "slug"; 


function BrandEdit() {
    const { id } = useParams();
    const [brandName, setBrandName] = useState("");
    const [add, setAddress] = useState("");
    const [brands, setBrands] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBrand = async () => {
            try {
                const res = await apiBrand.getBrandById(id);
                const brandData = res.data.data.attributes;
                setBrandName(brandData.brand_name);
                setAddress(brandData.address);
            } catch (e) {
                console.log(e);
            }
        };

        fetchBrand();
    }, [id]);

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const res = await apiBrand.getAll();
                const brandData = res.data.map((item) => {
                    return {
                        id: item.id,
                        name: item.attributes.brand_name,
                        add: item.attributes.address,
                    };
                });
                setBrands(brandData);
            } catch (e) {
                console.log(e);
            }
        };

        fetchBrands();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const brand = {
            brand_name: brandName,
            address: add,
            slug: slug(brandName),
        };
        try {
            const response = await apiBrand.editBrand(id, { data: brand });
            alert("Sửa thành công");
            navigate("/admin/brand");
        } catch (error) {
            console.log(error);
        }
    };
    


    return (
        <div className="container">
            <h1>Sửa thương hiệu</h1>
            <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
                <div className="form-group">
                    <label htmlFor="brand_name">Tên thương hiệu</label>
                    <input
                        type="text"
                        className="form-control"
                        name="brand_name"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="address">Địa chỉ</label>
                    <input
                        type="text"
                        className="form-control"
                        name="address"
                        value={add}
                        onChange={(e) => setAddress(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="slug">Slug</label>
                    <input
                        type="text"
                        className="form-control"
                        name="slug"
                        value={slug(brandName)}
                    />
                </div>
                
                <button type="submit" className="btn btn-primary mt-3">
                    Sửa thương hiệu
                </button>
            </form>
        </div>
    );
}

export default BrandEdit;
