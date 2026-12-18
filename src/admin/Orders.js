
import React, { useEffect, useState } from "react";
import "./Orders.css";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";
function Orders() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // =====================================
    // GET ORDERS
    // =====================================
    const getOrders = async () => {
        try {
            const response = await fetch(
               `${API_URL}/api/orders`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch orders");
            }

            const data = await response.json();

            console.log("Orders from backend:", data);

            if (Array.isArray(data)) {
                setOrders(data);
            } else {
                setOrders([]);
            }

        } catch (error) {
            console.log("Error fetching orders:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getOrders();
    }, []);

    // =====================================
    // UPDATE ORDER STATUS
    // =====================================
    const updateStatus = async (id, status) => {
        try {
            const response = await fetch(
                `${API_URL}/api/orders/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        orderStatus: status
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update order");
            }

            const data = await response.json();

            console.log("Updated order:", data);

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order._id === id
                        ? {
                              ...order,
                              orderStatus: status
                          }
                        : order
                )
            );

        } catch (error) {
            console.log("Error updating order:", error);
            alert(error.message);
        }
    };

    // =====================================
    // LOADING
    // =====================================
    if (loading) {
        return (
            <div className="orders-page">
                <h2>Loading Orders...</h2>
            </div>
        );
    }

    // =====================================
    // PAGE
    // =====================================
    return (
        <div className="orders-page">

            {/* BACK TO DASHBOARD */}
            <button
                className="back-dashboard-btn"
                onClick={() => navigate("/admin")}
            >
                ← Back to Dashboard
            </button>

            {/* HEADER */}
            <div className="orders-header">

                <div>
                    <h1>Orders</h1>

                    <p>
                        Manage customer orders
                    </p>
                </div>

                <div className="order-count">
                    Total Orders:{" "}
                    <strong>
                        {orders.length}
                    </strong>
                </div>

            </div>

            {/* NO ORDERS */}
            {orders.length === 0 ? (

                <div className="no-orders">
                    No orders available.
                </div>

            ) : (

                /* ORDERS LIST */
                <div className="orders-list">

                    {orders.map((order) => (

                        <div
                            className="order-card"
                            key={order._id}
                        >

                            {/* ORDER TOP */}
                            <div className="order-top">

                                <div>

                                    <h3>
                                        Order #
                                        {order._id.slice(-6)}
                                    </h3>

                                    <small>
                                        {order.createdAt
                                            ? new Date(
                                                  order.createdAt
                                              ).toLocaleString()
                                            : "Date unavailable"}
                                    </small>

                                </div>

                                <span
                                    className={`status ${
                                        order.orderStatus
                                            ? order.orderStatus
                                                  .toLowerCase()
                                                  .replace(" ", "-")
                                            : "pending"
                                    }`}
                                >
                                    {order.orderStatus || "Pending"}
                                </span>

                            </div>

                            {/* ORDER CONTENT */}
                            <div className="order-content">

                                {/* PRODUCT */}
                                <div className="order-product">

                                    {order.productImage && (
                                        <img
                                            src={order.productImage}
                                            alt={
                                                order.productName ||
                                                "Product"
                                            }
                                        />
                                    )}

                                    <div>

                                        <h4>
                                            {order.productName}
                                        </h4>

                                        <p>
                                            ₹{order.price}
                                        </p>

                                        <p>
                                            Quantity:{" "}
                                            {order.quantity}
                                        </p>

                                    </div>

                                </div>

                                {/* CUSTOMER */}
                                <div className="customer-details">

                                    <h4>
                                        Customer Details
                                    </h4>

                                    <p>
                                        <strong>
                                            Name:
                                        </strong>{" "}
                                        {order.customerName}
                                    </p>

                                    <p>
                                        <strong>
                                            Email:
                                        </strong>{" "}
                                        {order.email}
                                    </p>

                                    <p>
                                        <strong>
                                            Phone:
                                        </strong>{" "}
                                        {order.phone}
                                    </p>

                                    <p>
                                        <strong>
                                            Address:
                                        </strong>{" "}
                                        {order.address}
                                    </p>

                                    <p>
                                        {order.city},{" "}
                                        {order.state} -{" "}
                                        {order.pincode}
                                    </p>

                                </div>

                                {/* PAYMENT */}
                                <div className="payment-details">

                                    <h4>
                                        Payment
                                    </h4>

                                    <p>
                                        <strong>
                                            Method:
                                        </strong>{" "}
                                        {order.paymentMethod}
                                    </p>

                                    <p className="order-price">
                                        ₹{order.totalAmount}
                                    </p>

                                </div>

                            </div>

                            {/* STATUS */}
                            <div className="order-footer">

                                <label>
                                    Order Status
                                </label>

                                <select
                                    value={
                                        order.orderStatus ||
                                        "Pending"
                                    }
                                    onChange={(e) =>
                                        updateStatus(
                                            order._id,
                                            e.target.value
                                        )
                                    }
                                >

                                    <option value="Pending">
                                        Pending
                                    </option>

                                    <option value="Confirmed">
                                        Confirmed
                                    </option>

                                    <option value="Shipped">
                                        Shipped
                                    </option>

                                    <option value="Delivered">
                                        Delivered
                                    </option>

                                    <option value="Cancelled">
                                        Cancelled
                                    </option>

                                </select>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default Orders;

