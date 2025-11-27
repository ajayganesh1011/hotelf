import React, { useState } from "react";
import API from "../api/axios";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/auth/register", form)
      .then(() => {
        alert("Account created successfully!");
        navigate("/login");
      })
      .catch(() => alert("Failed to create account!"));
  };

  return (
    <div className="pt-24 max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Create Account</h1>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <input
          name="name"
          required
          className="p-3 border rounded-md"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          required
          className="p-3 border rounded-md"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          required
          className="p-3 border rounded-md"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="bg-yellow-600 text-white p-3 rounded-md hover:bg-yellow-700">
          Register
        </button>

        <p className="text-center text-gray-700">
          Already have an account?
          <Link to="/login" className="text-yellow-600 ml-1 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
