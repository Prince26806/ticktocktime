
import React, { useEffect, useState } from "react";
import "./MyOrder.css"; 
import API_URL from "../config";  

function MyOrder() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchMyOrders();
    }, []);

    const fetchMyOrders = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/orders/my-orders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch orders");
            }

            setOrders(data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <h2>Loading Orders...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="my-orders">

            <h1>My Orders</h1>
            <p>Check your recent purchases.</p>

            {orders.length === 0 ? (

                <div className="empty-orders">
                    <h2>No Orders Yet!</h2>
                    <p>Your purchased watches will appear here.</p>
                </div>

            ) : (

                <div className="orders-list">

                    {orders.map((order) => (

                        <div className="order-card" key={order._id}>

                            <div className="order-header">
                                <h3>
                                    Order #{order._id.slice(-6)}
                                </h3>

                                <span className={`status ${order.orderStatus.toLowerCase()}`}>
                                    {order.orderStatus}
                                </span>
                            </div>

                            <div className="order-content">

                                <img
                                    src={order.productImage}
                                    alt={order.productName}
                                />

                                <div className="order-info">

                                    <h3>{order.productName}</h3>

                                    <p>Price: ₹{order.price}</p>

                                    <p>Quantity: {order.quantity}</p>

                                    <p>
                                        Total: ₹{order.totalAmount}
                                    </p>

                                    <p>
                                        Payment: {order.paymentMethod}
                                    </p>

                                    <p>
                                        Date: {
                                            new Date(order.createdAt)
                                                .toLocaleDateString()
                                        }
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default MyOrder;
