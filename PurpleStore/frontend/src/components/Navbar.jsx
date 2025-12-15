import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const loadUser = () => {
      const savedUser = localStorage.getItem("user");
      setUser(savedUser ? JSON.parse(savedUser) : null);
    };

    loadUser(); // initial load

    // Listen for login/logout changes
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Notify navbar
    window.dispatchEvent(new Event("storage"));

    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 40px",
        backgroundColor: "#8b14f0",
        color: "white",
        fontWeight: "bold",
        alignItems: "center",
      }}
    >
      <Link to="/" style={{ color: "white", fontSize: "24px", textDecoration: "none" }}>
        PurpleStore
      </Link>

      {/* Right menu */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        {user ? (
          <>
            <span style={{ fontSize: "16px" }}>Hi, {user.name}</span>

            <Link
              to="/products"
              style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
            >
              Products
            </Link>

            <Link
              to="/cart"
              style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
            >
              Cart
            </Link>

            <button
              onClick={handleLogout}
              style={{
                padding: "6px 14px",
                background: "white",
                color: "#8b14f0",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
            >
              Login
            </Link>

            <Link
              to="/register"
              style={{ color: "white", textDecoration: "none", fontSize: "16px" }}
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
