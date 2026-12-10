import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Check login
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Collection protection
  const handleCollection = (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (token) {
      navigate("/collection");
    } else {
      navigate("/login", {
        state: { from: "/collection" }
      });
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <Link to="/">
          Tick Tock <span>Time</span>
        </Link>
      </div>

      {/* Navigation */}
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <a href="/collection" onClick={handleCollection}>
            Collection
          </a>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        <li>
          <Link to="/myorder">MyOrder</Link>
        </li>

       
      </ul>

      {/* Right Side */}
      <div className="nav-right">

        {user ? (
          <>
            <span className="user-name">
              Hello, {user.name}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="login-btn" to="/login">
              Login
            </Link>

            <Link className="register-btn" to="/register">
              Register
            </Link>
          </>
        )}

      </div>

      {/* Mobile Menu */}
      <button className="menu-btn">☰</button>

    </nav>
  );
}

export default Navbar;