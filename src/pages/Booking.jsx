import React, { useState, useEffect } from "react";
import API from "../api/axios";
import { useParams } from "react-router-dom";

export default function Booking() {
  const { roomId } = useParams();
  const [room, setRoom] = useState(null);

  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  useEffect(() => {
    API.get(`/rooms/${roomId}`).then((res) => setRoom(res.data));
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    API.post("/booking", { ...form, roomId })
      .then(() => alert("Booking Successful!"))
      .catch(() => alert("Booking failed"));
  };

  if (!room) return <p className="pt-32 text-center">Loading...</p>;

  return (
    <div className="pt-28 max-w-4xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-4">Book: {room.name}</h1>

      <div className="grid grid-cols-1 gap-4">
        <input
          type="date"
          name="checkIn"
          onChange={handleChange}
          className="border p-3 rounded-md"
        />

        <input
          type="date"
          name="checkOut"
          onChange={handleChange}
          className="border p-3 rounded-md"
        />

        <input
          type="number"
          name="guests"
          min="1"
          onChange={handleChange}
          className="border p-3 rounded-md"
          placeholder="Number of Guests"
        />

        <button
          onClick={handleSubmit}
          className="bg-yellow-600 text-white p-3 rounded-md mt-4 hover:bg-yellow-700"
        >
          Confirm Booking
        </button>
      </div>

    </div>
  );
}
