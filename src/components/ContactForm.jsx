import { useState } from "react";
import API from "../api/axios";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/contact", form);
    alert("Message submitted successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <form className="space-y-4 max-w-lg mx-auto" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        required
        placeholder="Your Name"
        className="w-full p-3 border rounded-lg"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        required
        placeholder="Your Email"
        className="w-full p-3 border rounded-lg"
        value={form.email}
        onChange={handleChange}
      />

      <textarea
        name="message"
        required
        placeholder="Your Message"
        className="w-full p-3 border rounded-lg"
        rows="5"
        value={form.message}
        onChange={handleChange}
      ></textarea>

      <button className="px-6 py-3 bg-blue-700 text-white rounded-lg w-full">
        Submit
      </button>
    </form>
  );
}
