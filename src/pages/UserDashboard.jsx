import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function UserDashboard() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsRes, bookingsRes, galleryRes, contactsRes] = await Promise.all([
          API.get("/rooms"),
          API.get("/bookings/my"),
          API.get("/gallery"),
          API.get("/contact"),
        ]);

        setRooms(roomsRes.data.filter(r => r.active)); // only active rooms
        setBookings(bookingsRes.data);
        setGallery(galleryRes.data);
        setContacts(contactsRes.data); // optional, maybe only show admin messages
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>

      {/* Active Rooms */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Available Rooms</h2>
        <div className="grid gap-4">
          {rooms.map((room) => (
            <div key={room._id} className="border p-4 rounded-md shadow">
              <h3 className="text-lg font-semibold">{room.name}</h3>
              <p>{room.description}</p>
              <p>Price: ${room.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* My Bookings */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">My Bookings</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <div className="grid gap-4">
            {bookings.map((b) => (
              <div key={b._id} className="border p-4 rounded-md shadow">
                <h3>{b.room.name}</h3>
                <p>Check-in: {new Date(b.checkIn).toLocaleDateString()}</p>
                <p>Check-out: {new Date(b.checkOut).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Gallery */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
        <div className="grid grid-cols-3 gap-4">
          {gallery.map((img) => (
            <div key={img._id} className="border rounded-md p-2">
              <img src={img.url} alt={img.description} className="w-full h-32 object-cover rounded-md" />
              <p>{img.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
