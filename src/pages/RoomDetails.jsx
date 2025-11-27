import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams, Link } from "react-router-dom";

export default function RoomDetails() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);

  useEffect(() => {
    API.get(`/rooms/${id}`)
      .then((res) => setRoom(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!room) return <p className="pt-32 text-center">Loading...</p>;

  return (
    <div className="pt-24 max-w-6xl mx-auto px-6">

      <img
        src={room.image}
        className="w-full h-[400px] object-cover rounded-xl shadow-lg"
      />

      <h1 className="text-4xl font-bold mt-6">{room.name}</h1>
      <p className="text-gray-500 mt-2">{room.description}</p>

      <p className="mt-4 text-2xl font-semibold text-yellow-600">
        ${room.price} / night
      </p>

      <Link
        to={`/booking/${room._id}`}
        className="mt-6 inline-block bg-yellow-600 text-white px-6 py-3 rounded-md text-lg hover:bg-yellow-700"
      >
        Book Now
      </Link>

    </div>
  );
}
