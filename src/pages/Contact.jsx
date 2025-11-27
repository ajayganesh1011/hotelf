import React, { useState } from "react";
import API from "../api/axios";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    API.post("/contact", form)
      .then(() => alert("Message sent successfully!"))
      .catch(() => alert("Failed to send message"));
  };

  return (
    <div className="pt-24 max-w-4xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

      <div className="grid gap-4">
        <input
          className="p-3 border rounded-md"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          className="p-3 border rounded-md"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <textarea
          className="p-3 border rounded-md"
          name="message"
          rows="5"
          placeholder="Message"
          onChange={handleChange}
        />

        <button
          onClick={handleSubmit}
          className="bg-yellow-600 text-white p-3 rounded-md hover:bg-yellow-700"
        >
          Send Message
        </button>
      </div>

    </div>
  );
}
