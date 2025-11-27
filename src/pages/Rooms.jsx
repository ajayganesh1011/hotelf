import React, { useEffect, useState } from "react";
import API from "../api/axios";
import RoomCard from "../components/RoomCard";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    API.get("/rooms")
      .then((res) => setRooms(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6">

      <h1 className="text-4xl font-bold mb-6">Available Rooms</h1>

      {rooms.length === 0 && (
        <p className="text-gray-500">Loading rooms...</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <RoomCard
            key={room._id}
            id={room._id}
            title={room.name}
            price={room.price}
            image={room.image}
          />
        ))}
      </div>
    </div>
  );
}
