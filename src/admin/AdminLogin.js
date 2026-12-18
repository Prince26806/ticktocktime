import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminAuth.css";
import API_URL from "../config";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_URL}/api/admin/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminName", data.admin.name);
      localStorage.setItem("adminEmail", data.admin.email);

      alert("Admin Login Successful!");

      navigate("/admin");
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  return (
    <div className="admin-auth-page">
      <div className="admin-auth-box">

        <h1>Tick Tock Time</h1>
        <p className="admin-subtitle">Admin Panel</p>

        <h2>Admin Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="auth-switch">
          Don't have an admin account?
          <Link to="/admin/register">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;