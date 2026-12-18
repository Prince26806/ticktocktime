import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import API_URL from "../config";


function AdminDashboard() {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    const adminToken = localStorage.getItem("adminToken");
    const adminName = localStorage.getItem("adminName");

    const [customers, setCustomers] = useState([]);

    // ================= FETCH PRODUCTS =================

    useEffect(() => {
        fetch(`${API_URL}/api/products`)
            .then((response) => response.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setProducts(data);
                } else if (data.products && Array.isArray(data.products)) {
                    setProducts(data.products);
                }
            })
            .catch((error) => {
                console.log("Products Error:", error);
            });
    }, []);

    // ================= FETCH ORDERS =================

    useEffect(() => {
        fetch(`${API_URL}/api/orders`)
            .then((response) => response.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setOrders(data);
                } else if (data.orders && Array.isArray(data.orders)) {
                    setOrders(data.orders);
                }
            })
            .catch((error) => {
                console.log("Orders Error:", error);
            });
    }, []);

    // ================= CALCULATE STOCK =================

    const totalStock = products.reduce((total, product) => {
        return total + Number(product.stock || 0);
    }, 0);

    // =================Fetch Total Customers ================
    useEffect(() => {
        fetch(`${API_URL}/api/orders`)
            .then((response) => response.json())
            .then((data) => {
                const orderData = Array.isArray(data)
                    ? data
                    : data.orders || [];

                setOrders(orderData);

                // Get unique customers who have purchased products
                const uniqueCustomers = [
                    ...new Map(
                        orderData.map((order) => [
                            order.email,
                            order
                        ])
                    ).values()
                ];

                setCustomers(uniqueCustomers);
            })
            .catch((error) => {
                console.log("Orders Error:", error);
            });
    }, []);

    // ================= LOGOUT =================

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminName");
        localStorage.removeItem("adminEmail");

        navigate("/admin/login");
    };

    return (
        <div className="admin-dashboard">

            {/* ================= SIDEBAR ================= */}

            <aside className="admin-sidebar">

                {/* LOGO */}

                <div className="admin-logo">
                    <h1>Tick Tock Time</h1>
                    <p>Admin Panel</p>
                </div>

                {/* MENU */}

                <nav className="admin-menu">

                    <Link to="/admin" className="menu-item active">
                        Dashboard
                    </Link>

                    <Link
                        to="/admin/ManageProducts"
                        className="menu-item"
                    >
                        Manage Products
                    </Link>

                    <Link
                        to="/admin/orders"
                        className="menu-item"
                    >
                        Orders
                    </Link>

                    {/* CATEGORY */}

                    <div className="category-heading">
                        Categories
                    </div>

                    <Link
                        to="/admin/Category/men"
                        className="category-item"
                    >
                        Men
                    </Link>

                    <Link
                        to="/admin/Category/women"
                        className="category-item"
                    >
                        Women
                    </Link>

                    <Link
                        to="/admin/Category/kids"
                        className="category-item"
                    >
                        Kids
                    </Link>

                    {/* WEBSITE */}

                    <Link
                        to="/"
                        className="menu-item website-link"
                    >
                        View Website
                    </Link>

                    {/* ================= AUTH ================= */}

                    {!adminToken ? (
                        <>
                            <Link
                                to="/admin/login"
                                className="menu-item auth-menu"
                            >
                                Login
                            </Link>

                            <Link
                                to="/admin/register"
                                className="menu-item auth-menu"
                            >
                                Register
                            </Link>
                        </>
                    ) : (
                        <>
                            <div className="admin-user">
                                <span>Hi,</span> {adminName || "Admin"}
                            </div>

                            <button
                                className="logout-button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    )}

                </nav>
            </aside>

            {/* ================= MAIN CONTENT ================= */}

            <main className="admin-main">

                {/* HEADER */}

                <div className="admin-header">

                    <div>
                        <h2>Dashboard</h2>

                        <p>
                            Welcome to Tick Tock Time Admin Panel
                        </p>
                    </div>

                    <div className="header-admin">

                        {adminToken ? (
                            <>
                                <span>
                                    Hi, {adminName || "Admin"}
                                </span>

                                <button onClick={handleLogout}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <div className="header-auth">

                                <Link to="/admin/login">
                                    Login
                                </Link>

                                <Link to="/admin/register">
                                    Register
                                </Link>

                            </div>
                        )}

                    </div>

                </div>

                {/* ================= DASHBOARD CARDS ================= */}

                <div className="dashboard-cards">

                    {/* PRODUCTS */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            📦
                        </div>

                        <div className="card-info">
                            <h3>{products.length}</h3>
                            <p>Total Products</p>
                        </div>

                    </div>

                    {/* ORDERS */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            🛒
                        </div>

                        <div className="card-info">
                            <h3>{orders.length}</h3>
                            <p>Total Orders</p>
                        </div>

                    </div>

                    {/* STOCK */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            📊
                        </div>

                        <div className="card-info">
                            <h3>{totalStock}</h3>
                            <p>Total Stock</p>
                        </div>

                    </div>

                    {/* USERS */}

                    <div className="dashboard-card">

                        <div className="card-icon">
                            👤
                        </div>

                        <div className="card-info">
                            <h3>{customers.length}</h3>
                            <p>Total Customers</p>
                        </div>

                    </div>

                </div>

                {/* ================= QUICK ACTIONS ================= */}

                <section className="dashboard-section">

                    <h2>Quick Actions</h2>

                    <div className="quick-actions">

                        <Link
                            to="/admin/ManageProducts"
                            className="quick-card"
                        >
                            <span>➕</span>
                            <h3>Manage Products</h3>
                            <p>
                                Add, edit or delete products
                            </p>
                        </Link>

                        <Link
                            to="/admin/orders"
                            className="quick-card"
                        >
                            <span>🛍️</span>
                            <h3>View Orders</h3>
                            <p>
                                Check customer orders
                            </p>
                        </Link>

                        <Link
                            to="/"
                            className="quick-card"
                        >
                            <span>🌐</span>
                            <h3>View Website</h3>
                            <p>
                                Open user website
                            </p>
                        </Link>

                    </div>

                </section>

                {/* ================= RECENT ORDERS ================= */}

                <section className="dashboard-section">

                    <div className="section-header">

                        <h2>Recent Orders</h2>

                        <Link to="/admin/orders">
                            View All
                        </Link>

                    </div>

                    {orders.length === 0 ? (

                        <div className="no-orders">
                            <p>No orders available.</p>
                        </div>

                    ) : (

                        <div className="orders-table-container">

                            <table className="orders-table">

                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Product</th>
                                        <th>Amount</th>
                                        <th>Payment</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {orders.slice(0, 5).map((order, index) => (

                                        <tr key={order._id || index}>

                                            <td>
                                                {order.customerName || "N/A"}
                                            </td>

                                            <td>
                                                {order.productName || "N/A"}
                                            </td>

                                            <td>
                                                ₹{order.totalAmount || order.price || 0}
                                            </td>

                                            <td>
                                                {order.paymentMethod || "COD"}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;