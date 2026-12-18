import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminAuth.css";
import API_URL from "../config";

function AdminRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/admin/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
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

      alert("Admin Registration Successful!");

      navigate("/admin/login");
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

        <h2>Admin Registration</h2>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Enter Admin Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">
            Register
          </button>

        </form>

        <p className="auth-switch">
          Already have an admin account?
          <Link to="/admin/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default AdminRegister;