import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosClient";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg("Checking...");

    try {
      const response = await api.post("/login/", {
        email,
        password,
      });

      // Save token + user in localStorage
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Let navbar update
      window.dispatchEvent(new Event("storage"));

      setMsg("Login successful!");

      setTimeout(() => navigate("/"), 800);
    } catch (error) {
      setMsg("Invalid login");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", paddingTop: "70px" }}>
      <form
        onSubmit={handleLogin}
        style={{
          width: "400px",
          padding: "40px",
          borderRadius: "12px",
          background: "white",
          boxShadow: "0px 2px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button type="submit" style={btnStyle}>
          Login
        </button>

        {msg && <p style={{ marginTop: 12 }}>{msg}</p>}

        <p style={{ marginTop: "15px" }}>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(to right, #8A2BE2, #C084FC)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  marginTop: "20px",
  cursor: "pointer",
};
