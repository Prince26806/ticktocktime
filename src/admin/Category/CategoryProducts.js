import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CategoryProducts.css";
import API_URL from "../../config";

const P_URL = "http://localhost:5000/api/products";

function CategoryProducts() {
    const { category } = useParams();
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCategoryProducts();
    }, [category]);

    const getCategoryProducts = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                `${P_URL}/category/${category}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to fetch products"
                );
            }

            setProducts(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error("CATEGORY ERROR:", error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="category-products-page">

            <button
                className="back-dashboard-btn"
                onClick={() => navigate("/admin")}
            >
                ← Back to Dashboard
            </button>

            <div className="category-header">

                <div>
                    <h1>{category} Watches</h1>

                    <p>
                        All watches available in the {category} category.
                    </p>
                </div>

                <div className="product-count">
                    <span>Total Products</span>
                    <strong>{products.length}</strong>
                </div>

            </div>

            {loading ? (

                <div className="products-message">
                    Loading products...
                </div>

            ) : products.length === 0 ? (

                <div className="products-message">
                    No {category} watches available.
                </div>

            ) : (

                <div className="category-products-grid">

                    {products.map((item) => (

                        <div
                            className="category-product-card"
                            key={item._id}
                        >

                            <div className="category-product-image">

                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />
                                ) : (
                                    <span>No Image</span>
                                )}

                            </div>

                            <div className="category-product-info">

                                <h3>{item.name}</h3>

                                <span className="category-badge">
                                    {item.category}
                                </span>

                                <h4>
                                    ₹{item.price}
                                </h4>

                                <p>
                                    {item.description}
                                </p>

                                <div className="category-stock">
                                    Stock: {item.stock}
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default CategoryProducts;