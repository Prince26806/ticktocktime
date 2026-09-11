import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollToTop from "./ScrollToTop";
import Footer from "./components/Footer"
import Home from "./user/Home"
import Collection from "./user/Collection";
import About from "./user/About";
import Contact from "./user/Contact";
import AdminDashboard from "./admin/AdminDashboard";
import ManageProducts from "./admin/ManageProducts";
import Orders from "./admin/Orders";
import CategoryProducts from "./admin/Category/CategoryProducts";
import Login from "./user/Login";
import Register from "./user/Register";
import MyOrders from "./user/MyOrders";
import { useEffect, useState } from "react";
import Loader from "./components/Loader";

import AdminLogin from "./admin/AdminLogin";
import AdminRegister from "./admin/AdminRegister";



function App() {

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <Loader />;
    }

    return (
        <BrowserRouter>
            <ScrollToTop />

            <Routes>

                <Route
                    path="/"
                    element={
                        <>
                            <Navbar />
                            <Home />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <>
                            <Navbar />
                            <Login />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/Collection"
                    element={
                        <>
                            <Navbar />
                            <Collection />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/About"
                    element={
                        <>
                            <Navbar />
                            <About />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/Contact"
                    element={
                        <>
                            <Navbar />
                            <Contact />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/MyOrders"
                    element={
                        <>
                            <Navbar />
                            <MyOrders />
                            <Footer />
                        </>
                    }
                />


                {/* Admin Authentication */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/register" element={<AdminRegister />} />

                {/* ADMIN WEBSITE */}

                <Route
                    path="/admin"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/ManageProducts"
                    element={<ManageProducts />}
                />

                <Route
                    path="/admin/Orders"
                    element={<Orders />}
                />

                <Route
                    path="/admin/Category/:category"
                    element={<CategoryProducts />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
