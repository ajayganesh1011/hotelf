import React, { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      login(res.data.user, res.data.token);
      if (res.data.user.role === "admin") navigate("/admin");
      else navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials!");
    }
  };

  return (
    <div className="pt-24 max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <input name="email" type="email" required className="p-3 border rounded-md" placeholder="Email" onChange={handleChange}/>
        <input name="password" type="password" required className="p-3 border rounded-md" placeholder="Password" onChange={handleChange}/>
        <button type="submit" className="bg-yellow-600 text-white p-3 rounded-md hover:bg-yellow-700">Login</button>
        <p className="text-center text-gray-700">
          Don’t have an account?
          <Link to="/register" className="text-yellow-600 ml-1 hover:underline">Register</Link>
        </p>
      </form>
    </div>
  );
}
