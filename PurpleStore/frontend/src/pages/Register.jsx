// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("Submitting...");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.error || data.message || "Registration failed");
        return;
      }

      setMsg(data.message || "Registered successfully");
      setTimeout(() => navigate("/login"), 900);
    } catch (err) {
      console.error("Register error:", err);
      setMsg("Network error — check backend is running");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", paddingTop: 80 }}>
      <form onSubmit={handleSubmit} style={{ width: 480 }}>
        <h2 style={{ textAlign: "center" }}>Create Account</h2>

        <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" style={{ width: "100%", padding: 12, margin: "12px 0", borderRadius: 8 }} />
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" style={{ width: "100%", padding: 12, margin: "12px 0", borderRadius: 8 }} />
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" style={{ width: "100%", padding: 12, margin: "12px 0", borderRadius: 8 }} />

        <button type="submit" style={{ width: "100%", padding: 12, background: "linear-gradient(to right,#8A2BE2,#C084FC)", color: "white", borderRadius: 8, border: "none" }}>
          Sign Up
        </button>

        {msg && <p style={{ textAlign: "center", marginTop: 12 }}>{msg}</p>}
      </form>
    </div>
  );
}
