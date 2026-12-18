import React, { useEffect, useState } from "react";
import "./ManageProducts.css";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

const PRODUCT_API = `${API_URL}/api/products`;

const emptyProduct = {
    name: "",
    price: "",
    category: "",
    stock: "",
    image: "",
    description: ""
};

function ManageProducts() {
    const navigate = useNavigate();

    const [product, setProduct] = useState(emptyProduct);

    const [products, setProducts] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);

    const [fetching, setFetching] = useState(true);


    // ================================
    // GET PRODUCTS
    // ================================

    const getProducts = async () => {

        try {

            setFetching(true);

            const response = await fetch(PRODUCT_API);

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch products");
            }

            if (Array.isArray(data)) {
                setProducts(data);
            } else {
                setProducts([]);
            }

        } catch (error) {

            console.log("GET PRODUCTS ERROR:", error);

            alert("Unable to load products.");

        } finally {

            setFetching(false);

        }

    };


    useEffect(() => {

        getProducts();

    }, []);


    // ================================
    // HANDLE INPUT
    // ================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setProduct((previous) => ({
            ...previous,
            [name]: value
        }));

    };


    // ================================
    // ADD / UPDATE PRODUCT
    // ================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            const url = editingId
                ? `${PRODUCT_API}/${editingId}`
                : PRODUCT_API;

            const method = editingId ? "PUT" : "POST";

            console.log("URL:", url);
            console.log("METHOD:", method);
            console.log("EDITING ID:", editingId);

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: product.name,
                    price: Number(product.price),
                    category: product.category,
                    stock: Number(product.stock),
                    image: product.image,
                    description: product.description
                })
            });

            const text = await response.text();

            console.log("SERVER RESPONSE:", text);

            let data;

            try {
                data = JSON.parse(text);
            } catch {
                throw new Error(
                    "Backend returned HTML instead of JSON."
                );
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Update failed"
                );
            }

            alert(
                editingId
                    ? "Product updated successfully!"
                    : "Product added successfully!"
            );

            setProduct(emptyProduct);
            setEditingId(null);

            getProducts();

        } catch (error) {
            console.log("SAVE ERROR:", error);
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };


    // ================================
    // EDIT PRODUCT
    // ================================

    const handleEdit = (product) => {

        setProduct({

            name: product.name || "",

            price: product.price || "",

            category: product.category || "",

            stock: product.stock || "",

            image: product.image || "",

            description: product.description || ""

        });


        setEditingId(product._id);


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    // ================================
    // DELETE PRODUCT
    // ================================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch(
                `${API_URL}/api/products/${id}`,
                {
                    method: "DELETE"
                }
            );

            const text = await response.text();

            let data;

            try {
                data = JSON.parse(text);
            } catch (error) {
                console.log("Server returned:", text);

                throw new Error(
                    "Server returned an invalid response."
                );
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete product"
                );
            }

            alert("Product deleted successfully!");

            // Remove deleted product immediately from screen
            setProducts((previousProducts) =>
                previousProducts.filter(
                    (product) => product._id !== id
                )
            );

        } catch (error) {

            console.log("DELETE ERROR:", error);

            alert(error.message);

        }
    };

    // ================================
    // CANCEL EDIT
    // ================================

    const cancelEdit = () => {

        setProduct(emptyProduct);

        setEditingId(null);

    };


    return (

        <div className="manage-products">
            <button
                className="back-dashboard-btn"
                onClick={() => navigate("/admin")}
            >
                ← Back to Dashboard
            </button>


            {/* =================================
                HEADER
            ================================= */}

            <div className="manage-header">

                <div>

                    <h1>
                        Manage Products
                    </h1>

                    <p>
                        Add, update and remove watches
                        from your store.
                    </p>

                </div>


                <div className="product-count">

                    <span>
                        Total Products
                    </span>

                    <strong>
                        {products.length}
                    </strong>

                   

                </div>

            </div>



            {/* =================================
                PRODUCT FORM
            ================================= */}

            <div className="product-form-card">

                <div className="form-title">

                    <h2>
                        {editingId
                            ? "Update Product"
                            : "Add New Product"}
                    </h2>

                    <p>
                        {editingId
                            ? "Update the selected product details."
                            : "Enter details for your new watch."}
                    </p>

                </div>


                <form
                    className="product-form"
                    onSubmit={handleSubmit}
                >


                    {/* NAME */}

                    <div className="form-group">

                        <label>
                            Product Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter product name"
                            value={product.name}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* PRICE */}

                    <div className="form-group">

                        <label>
                            Price
                        </label>

                        <input
                            type="number"
                            name="price"
                            placeholder="Enter price"
                            min="0"
                            value={product.price}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* CATEGORY */}

                    <div className="form-group">

                        <label>
                            Category
                        </label>

                        <select
                            name="category"
                            value={product.category}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Category
                            </option>

                            <option value="Men">
                                Men
                            </option>

                            <option value="Women">
                                Women
                            </option>

                            <option value="Kids">
                                Kids
                            </option>

                        </select>

                    </div>


                    {/* STOCK */}

                    <div className="form-group">

                        <label>
                            Stock
                        </label>

                        <input
                            type="number"
                            name="stock"
                            placeholder="Enter stock"
                            min="0"
                            value={product.stock}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* IMAGE */}

                    <div className="form-group full">

                        <label>
                            Image URL
                        </label>

                        <input
                            type="url"
                            name="image"
                            placeholder="https://example.com/watch.jpg"
                            value={product.image}
                            onChange={handleChange}
                        />

                    </div>


                    {/* DESCRIPTION */}

                    <div className="form-group full">

                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            placeholder="Enter product description"
                            value={product.description}
                            onChange={handleChange}
                            rows="4"
                        />

                    </div>


                    {/* BUTTONS */}

                    <div className="form-buttons">

                        <button
                            type="submit"
                            className="save-product-btn"
                            disabled={loading}
                        >

                            {loading

                                ? "Saving..."

                                : editingId
                                    ? "Update Product"
                                    : "Add Product"

                            }

                        </button>


                        {editingId && (

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={cancelEdit}
                            >
                                Cancel
                            </button>

                        )}

                    </div>


                </form>

            </div>



            {/* =================================
                PRODUCTS
            ================================= */}

            <div className="products-section">

                <div className="products-section-header">

                    <div>

                        <h2>
                            All Products
                        </h2>

                        <p>
                            Products currently available
                            in your store.
                        </p>

                    </div>


                    <button
                        className="refresh-btn"
                        onClick={getProducts}
                    >
                        ↻ Refresh
                    </button>

                </div>


                {fetching ? (

                    <div className="products-message">
                        Loading products...
                    </div>

                ) : products.length === 0 ? (

                    <div className="products-message">
                        No products available.
                    </div>

                ) : (

                    <div className="products-table-wrapper">

                        <table className="products-table">

                            <thead>

                                <tr>

                                    <th>
                                        Image
                                    </th>

                                    <th>
                                        Product
                                    </th>

                                    <th>
                                        Category
                                    </th>

                                    <th>
                                        Price
                                    </th>

                                    <th>
                                        Stock
                                    </th>

                                    <th>
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {products.map((item) => (

                                    <tr key={item._id}>

                                        {/* IMAGE */}

                                        <td>

                                            <div className="table-image">

                                                {item.image ? (

                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                    />

                                                ) : (

                                                    <span>
                                                        No Image
                                                    </span>

                                                )}

                                            </div>

                                        </td>


                                        {/* NAME */}

                                        <td>

                                            <div className="table-product-name">

                                                <strong>
                                                    {item.name}
                                                </strong>

                                                <small>
                                                    {item.description}
                                                </small>

                                            </div>

                                        </td>


                                        {/* CATEGORY */}

                                        <td>

                                            <span className="category-badge">

                                                {item.category}

                                            </span>

                                        </td>


                                        {/* PRICE */}

                                        <td>

                                            <strong>
                                                ₹{item.price}
                                            </strong>

                                        </td>


                                        {/* STOCK */}

                                        <td>

                                            <span
                                                className={
                                                    item.stock === 0
                                                        ? "stock out"
                                                        : item.stock <= 5
                                                            ? "stock low"
                                                            : "stock available"
                                                }
                                            >

                                                {item.stock === 0
                                                    ? "Out of Stock"
                                                    : item.stock <= 5
                                                        ? `Low (${item.stock})`
                                                        : item.stock
                                                }

                                            </span>

                                        </td>


                                        {/* ACTIONS */}

                                        <td>

                                            <div className="action-buttons">

                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        handleEdit(item)
                                                    }
                                                >
                                                    Edit
                                                </button>


                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDelete(item._id)
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


        </div>

    );

}

export default ManageProducts;