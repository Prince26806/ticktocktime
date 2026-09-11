
import React, { useEffect, useState } from "react";
import "./Collection.css";

function Collection() {
    // =====================================
    // STATES
    // =====================================

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    // Product selected for details / order
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Controls whether order form is displayed
    const [showOrderForm, setShowOrderForm] = useState(false);

    // Order form data
    const [orderData, setOrderData] = useState({
        customerName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        paymentMethod: "Cash on Delivery"
    });

    const [placingOrder, setPlacingOrder] = useState(false);

    // =====================================
    // GET PRODUCTS
    // =====================================

    useEffect(() => {
        fetch("http://localhost:5000/api/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                return response.json();
            })
            .then((data) => {
                if (Array.isArray(data)) {
                    setProducts(data);
                } else {
                    setProducts([]);
                }

                setLoading(false);
            })
            .catch((error) => {
                console.log("Product Fetch Error:", error);
                setProducts([]);
                setLoading(false);
            });
    }, []);

    // =====================================
    // SEARCH + CATEGORY FILTER
    // =====================================

    const filteredProducts = products.filter((product) => {
        const searchText = search.toLowerCase();

        const productName = product.name
            ? product.name.toLowerCase()
            : "";

        const productDescription = product.description
            ? product.description.toLowerCase()
            : "";

        const matchesSearch =
            productName.includes(searchText) ||
            productDescription.includes(searchText);

        const matchesCategory =
            category === "All" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    // =====================================
    // PRODUCT CARD CLICK
    // =====================================

    const handleProductClick = (product) => {
        setSelectedProduct(product);
        setShowOrderForm(false);
    };

    // =====================================
    // BUY NOW
    // =====================================

    const handleBuyNow = (product) => {
        if (product.stock <= 0) {
            alert("This product is out of stock.");
            return;
        }

        setSelectedProduct(product);
        setShowOrderForm(true);
    };

    // =====================================
    // CLOSE PRODUCT DETAILS
    // =====================================

    const closeProductDetails = () => {
        setSelectedProduct(null);
        setShowOrderForm(false);
    };

    // =====================================
    // CLOSE ORDER FORM
    // =====================================

    const closeOrderForm = () => {
        setSelectedProduct(null);
        setShowOrderForm(false);
    };

    // =====================================
    // ORDER INPUT CHANGE
    // =====================================

    const handleOrderChange = (e) => {
        const { name, value } = e.target;

        setOrderData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // =====================================
    // PLACE ORDER
    // =====================================

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (!selectedProduct) {
            return;
        }

        setPlacingOrder(true);

        const order = {
            customerName: orderData.customerName,
            email: orderData.email,
            phone: orderData.phone,
            address: orderData.address,
            city: orderData.city,
            state: orderData.state,
            pincode: orderData.pincode,

            productId: selectedProduct._id,
            productName: selectedProduct.name,
            productImage: selectedProduct.image,

            price: Number(selectedProduct.price),
            quantity: 1,
            totalAmount: Number(selectedProduct.price),

            paymentMethod: orderData.paymentMethod
        };

        try {
            const response = await fetch(
                "http://localhost:5000/api/orders",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(order)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Order failed"
                );
            }

            alert("Order placed successfully!");

            // Close modal
            setSelectedProduct(null);
            setShowOrderForm(false);

            // Reset form
            setOrderData({
                customerName: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                state: "",
                pincode: "",
                paymentMethod: "Cash on Delivery"
            });

        } catch (error) {
            console.log("Order Error:", error);

            alert(error.message);
        } finally {
            setPlacingOrder(false);
        }
    };

    // =====================================
    // LOADING
    // =====================================

    if (loading) {
        return (
            <h2 className="loading">
                Loading Products...
            </h2>
        );
    }

    // =====================================
    // PAGE
    // =====================================

    return (
        <div className="collection">

            {/* =====================================
                HEADING
            ===================================== */}

            <div className="collection-heading">

                <h1>
                    Our Collection
                </h1>

                <p>
                    Discover our latest watches
                </p>

            </div>

            {/* =====================================
                SEARCH + CATEGORY
            ===================================== */}

            <div className="collection-controls">

                <input
                    type="text"
                    placeholder="Search watches..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="search-input"
                />

                <select
                    value={category}
                    onChange={(e) =>
                        setCategory(e.target.value)
                    }
                    className="category-filter"
                >

                    <option value="All">
                        All Categories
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

            {/* =====================================
                PRODUCTS
            ===================================== */}

            <div className="products-grid">

                {filteredProducts.length === 0 ? (

                    <div className="no-products">
                        <h2>
                            No Products Found
                        </h2>

                        <p>
                            Try another search or category.
                        </p>
                    </div>

                ) : (

                    filteredProducts.map((product) => (

                        <div
                            className="product-card"
                            key={product._id}

                            onClick={() =>
                                handleProductClick(product)
                            }
                        >

                            {/* PRODUCT IMAGE */}

                            <div className="product-image">

                                {product.image ? (

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />

                                ) : (

                                    <div className="no-image">
                                        No Image
                                    </div>

                                )}

                            </div>

                            {/* PRODUCT INFORMATION */}

                            <div className="product-info">

                                <span className="category">
                                    {product.category}
                                </span>

                                <h3>
                                    {product.name}
                                </h3>

                                <p className="description">
                                    {product.description}
                                </p>

                                <h4>
                                    ₹{product.price}
                                </h4>

                                <p className="stock-text">
                                    Stock: {product.stock}
                                </p>

                                {/* BUY NOW */}

                                <button
                                    className="buy-now-btn"

                                    onClick={(e) => {
                                        e.stopPropagation();

                                        handleBuyNow(product);
                                    }}

                                    disabled={
                                        product.stock <= 0
                                    }
                                >

                                    {product.stock > 0
                                        ? "Buy Now"
                                        : "Out of Stock"}

                                </button>

                            </div>

                        </div>

                    ))

                )}

            </div>

            {/* =====================================
                PRODUCT DETAILS POPUP
            ===================================== */}

            {selectedProduct && !showOrderForm && (

                <div
                    className="product-overlay"

                    onClick={closeProductDetails}
                >

                    <div
                        className="product-details-modal"

                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    >

                        {/* CLOSE */}

                        <button
                            className="close-product"

                            onClick={closeProductDetails}
                        >
                            ×
                        </button>

                        <div className="product-details-content">

                            {/* IMAGE */}

                            <div className="product-details-image">

                                {selectedProduct.image ? (

                                    <img
                                        src={
                                            selectedProduct.image
                                        }
                                        alt={
                                            selectedProduct.name
                                        }
                                    />

                                ) : (

                                    <div className="no-image">
                                        No Image
                                    </div>

                                )}

                            </div>

                            {/* DETAILS */}

                            <div className="product-details-info">

                                <span className="category">
                                    {selectedProduct.category}
                                </span>

                                <h2>
                                    {selectedProduct.name}
                                </h2>

                                <h3>
                                    ₹{selectedProduct.price}
                                </h3>

                                <p className="full-description">
                                    {selectedProduct.description}
                                </p>

                                <p className="stock-details">

                                    <strong>
                                        Stock:
                                    </strong>{" "}

                                    {selectedProduct.stock > 0
                                        ? `${selectedProduct.stock} Available`
                                        : "Out of Stock"}

                                </p>

                                <button
                                    className="details-buy-btn"

                                    disabled={
                                        selectedProduct.stock <= 0
                                    }

                                    onClick={() =>
                                        handleBuyNow(
                                            selectedProduct
                                        )
                                    }
                                >

                                    {selectedProduct.stock > 0
                                        ? "Buy Now"
                                        : "Out of Stock"}

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

            {/* =====================================
                ORDER MODAL
            ===================================== */}

            {selectedProduct && showOrderForm && (

                <div className="order-overlay">

                    <div className="order-modal">

                        {/* CLOSE */}

                        <button
                            className="close-order"

                            onClick={closeOrderForm}
                        >
                            ×
                        </button>

                        <h2>
                            Complete Your Order
                        </h2>

                        {/* SELECTED PRODUCT */}

                        <div className="selected-product">

                            {selectedProduct.image && (

                                <img
                                    src={
                                        selectedProduct.image
                                    }
                                    alt={
                                        selectedProduct.name
                                    }
                                />

                            )}

                            <div>

                                <h3>
                                    {selectedProduct.name}
                                </h3>

                                <p>
                                    ₹{selectedProduct.price}
                                </p>

                            </div>

                        </div>

                        {/* ORDER FORM */}

                        <form
                            className="order-form"

                            onSubmit={handlePlaceOrder}
                        >

                            {/* NAME */}

                            <input
                                type="text"
                                name="customerName"
                                placeholder="Full Name"

                                value={
                                    orderData.customerName
                                }

                                onChange={
                                    handleOrderChange
                                }

                                required
                            />

                            {/* EMAIL */}

                            <input
                                type="email"
                                name="email"
                                placeholder="Email"

                                value={
                                    orderData.email
                                }

                                onChange={
                                    handleOrderChange
                                }

                                required
                            />

                            {/* PHONE */}

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"

                                value={
                                    orderData.phone
                                }

                                onChange={
                                    handleOrderChange
                                }

                                required
                            />

                            {/* ADDRESS */}

                            <textarea
                                name="address"
                                placeholder="Full Address"

                                value={
                                    orderData.address
                                }

                                onChange={
                                    handleOrderChange
                                }

                                required
                            />

                            {/* CITY + STATE */}

                            <div className="order-row">

                                <input
                                    type="text"
                                    name="city"
                                    placeholder="City"

                                    value={
                                        orderData.city
                                    }

                                    onChange={
                                        handleOrderChange
                                    }

                                    required
                                />

                                <input
                                    type="text"
                                    name="state"
                                    placeholder="State"

                                    value={
                                        orderData.state
                                    }

                                    onChange={
                                        handleOrderChange
                                    }

                                    required
                                />

                            </div>

                            {/* PINCODE */}

                            <input
                                type="text"
                                name="pincode"
                                placeholder="Pincode"

                                value={
                                    orderData.pincode
                                }

                                onChange={
                                    handleOrderChange
                                }

                                required
                            />

                            {/* PAYMENT */}

                            <label className="payment-label">
                                Payment Method
                            </label>

                            <select
                                name="paymentMethod"

                                value={
                                    orderData.paymentMethod
                                }

                                onChange={
                                    handleOrderChange
                                }

                                className="payment-select"
                            >

                                <option value="Cash on Delivery">
                                    Cash on Delivery
                                </option>

                                <option value="UPI">
                                    UPI
                                </option>

                                <option value="Card">
                                    Card
                                </option>

                            </select>

                            {/* TOTAL */}

                            <div className="order-total">

                                <span>
                                    Total
                                </span>

                                <strong>
                                    ₹{selectedProduct.price}
                                </strong>

                            </div>

                            {/* PLACE ORDER */}

                            <button
                                type="submit"

                                className="place-order-btn"

                                disabled={placingOrder}
                            >

                                {placingOrder
                                    ? "Placing Order..."
                                    : "Place Order"}

                            </button>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Collection;

