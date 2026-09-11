import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MyOrders.css";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/orders/my-orders",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch orders"
                    );
                }

                setOrders(data.orders || []);

            } catch (error) {
                console.error("My Orders Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [token]);

    if (!token) {
        return (
            <div className="orders-login">
                <h2>Please Login</h2>

                <p>
                    Login to see your orders.
                </p>

                <Link
                    to="/login"
                    className="login-order-btn"
                >
                    Login
                </Link>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="orders-loading">
                <h2>Loading your orders...</h2>
            </div>
        );
    }

    return (
        <div className="my-orders-page">

            <div className="orders-header">
                <p>YOUR SHOPPING</p>

                <h1>My Orders</h1>

                <span>
                    Track all your Tick Tock Time orders.
                </span>
            </div>

            {orders.length === 0 ? (

                <div className="no-orders">

                    <div className="empty-icon">
                        ⌚
                    </div>

                    <h2>No Orders Yet</h2>

                    <p>
                        You haven't placed any orders yet.
                    </p>

                    <Link
                        to="/collection"
                        className="shop-now-btn"
                    >
                        Explore Collection →
                    </Link>

                </div>

            ) : (

                <div className="orders-container">

                    {orders.map((order) => (

                        <div
                            className="order-card"
                            key={order._id}
                        >

                            {/* Order Header */}

                            <div className="order-top">

                                <div>

                                    <span>
                                        ORDER ID
                                    </span>

                                    <h3>
                                        #
                                        {order._id
                                            .slice(-8)
                                            .toUpperCase()}
                                    </h3>

                                </div>

                                <div
                                    className={`order-status ${order.orderStatus
                                        .toLowerCase()
                                        .replace(" ", "-")}`}
                                >
                                    {order.orderStatus}
                                </div>

                            </div>


                            {/* Date */}

                            <div className="order-date">

                                Ordered on:{" "}

                                {new Date(
                                    order.createdAt
                                ).toLocaleDateString("en-IN", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric"
                                })}

                            </div>


                            {/* Product */}

                            <div className="order-products">

                                <div className="order-product">

                                    <img
                                        src={
                                            order.productImage ||
                                            "/images/watch-placeholder.jpg"
                                        }
                                        alt={order.productName}
                                    />

                                    <div className="product-details">

                                        <h4>
                                            {order.productName}
                                        </h4>

                                        <p>
                                            Quantity:{" "}
                                            {order.quantity}
                                        </p>

                                        <p>
                                            Price: ₹
                                            {order.price}
                                        </p>

                                    </div>

                                </div>

                            </div>


                            {/* Tracking */}

                            {order.orderStatus !== "Cancelled" && (

                                <div className="order-tracking">

                                    <div
                                        className={
                                            "tracking-step " +
                                            (
                                                [
                                                    "Pending",
                                                    "Confirmed",
                                                    "Shipped",
                                                    "Delivered"
                                                ].includes(
                                                    order.orderStatus
                                                )
                                                    ? "active"
                                                    : ""
                                            )
                                        }
                                    >
                                        <span>1</span>
                                        <p>Pending</p>
                                    </div>


                                    <div
                                        className={
                                            "tracking-step " +
                                            (
                                                [
                                                    "Confirmed",
                                                    "Shipped",
                                                    "Delivered"
                                                ].includes(
                                                    order.orderStatus
                                                )
                                                    ? "active"
                                                    : ""
                                            )
                                        }
                                    >
                                        <span>2</span>
                                        <p>Confirmed</p>
                                    </div>


                                    <div
                                        className={
                                            "tracking-step " +
                                            (
                                                [
                                                    "Shipped",
                                                    "Delivered"
                                                ].includes(
                                                    order.orderStatus
                                                )
                                                    ? "active"
                                                    : ""
                                            )
                                        }
                                    >
                                        <span>3</span>
                                        <p>Shipped</p>
                                    </div>


                                    <div
                                        className={
                                            "tracking-step " +
                                            (
                                                order.orderStatus ===
                                                "Delivered"
                                                    ? "active"
                                                    : ""
                                            )
                                        }
                                    >
                                        <span>4</span>
                                        <p>Delivered</p>
                                    </div>

                                </div>

                            )}


                            {/* Cancelled */}

                            {order.orderStatus === "Cancelled" && (

                                <div className="cancelled-message">

                                    ❌ This order has been cancelled.

                                </div>

                            )}


                            {/* Bottom */}

                            <div className="order-bottom">

                                <div>

                                    <span>
                                        PAYMENT
                                    </span>

                                    <strong>
                                        {order.paymentMethod}
                                    </strong>

                                </div>


                                <div>

                                    <span>
                                        TOTAL AMOUNT
                                    </span>

                                    <strong>
                                        ₹{order.totalAmount}
                                    </strong>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default MyOrders;
