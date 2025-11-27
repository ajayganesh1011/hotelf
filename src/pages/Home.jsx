import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import RoomCard from "../components/RoomCard";
import ContactForm from "../components/ContactForm";
import api from "../api/axios"; // Axios instance

export default function Home() {
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const [availableRooms, setAvailableRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch available rooms
  const checkAvailability = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/rooms/check-availability", bookingData);
      setAvailableRooms(res.data.rooms || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="pt-20">

      {/* ============================
          HERO SECTION + BOOKING FORM
      ============================= */}
      <section
        className="h-[90vh] bg-cover bg-center flex items-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501117716987-c8e1ecb210ff?auto=format&fit=crop&w=1400')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative max-w-5xl mx-auto text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold drop-shadow-lg">
            Raynott Hotels
          </h1>
          <p className="mt-4 text-xl md:text-2xl">
            Experience Luxury • Comfort • International Hospitality
          </p>

          {/* BOOKING FORM */}
          <div className="mt-10 bg-white bg-opacity-20 backdrop-blur-md shadow-2xl p-6 rounded-2xl text-black">
            <form onSubmit={checkAvailability} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="font-semibold text-white">Check In</label>
                <input
                  type="date"
                  className="w-full p-3 rounded-md"
                  required
                  onChange={(e) =>
                    setBookingData({ ...bookingData, checkIn: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="font-semibold text-white">Check Out</label>
                <input
                  type="date"
                  className="w-full p-3 rounded-md"
                  required
                  onChange={(e) =>
                    setBookingData({ ...bookingData, checkOut: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="font-semibold text-white">Guests</label>
                <input
                  type="number"
                  min="1"
                  className="w-full p-3 rounded-md"
                  required
                  onChange={(e) =>
                    setBookingData({ ...bookingData, guests: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-md text-lg p-3 mt-6 md:mt-0"
              >
                Check Availability
              </button>
            </form>
          </div>
        </motion.div>
      </section>

      {/* ============================
          AVAILABLE ROOMS LIST
      ============================= */}
      {availableRooms.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-14">
          <h2 className="text-3xl font-bold mb-6">Rooms Available</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {availableRooms.map((room) => (
              <RoomCard
                key={room._id}
                id={room._id}
                title={room.title}
                price={room.price}
                image={room.image}
              />
            ))}
          </div>
        </section>
      )}

      {loading && (
        <p className="text-center py-10 text-lg text-gray-600">Checking Availability...</p>
      )}


      {/* ============================
          ABOUT SECTION
      ============================= */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Welcome to Raynott Hotels</h2>
        <p className="text-gray-600 max-w-3xl mx-auto mt-4">
          Immerse yourself in the world of luxury with international-grade amenities,
          fine dining, and unforgettable comfort across our global branches.
        </p>
      </section>

      {/* ============================
          FEATURED ROOMS
      ============================= */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-6">Featured Rooms</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <RoomCard
            id="101"
            title="Deluxe Ocean View"
            price={250}
            image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800"
          />

          <RoomCard
            id="102"
            title="Executive Suite"
            price={450}
            image="https://images.unsplash.com/photo-1560448071-5bf063caee7d?auto=format&fit=crop&w=800"
          />

          <RoomCard
            id="103"
            title="Presidential Royal Suite"
            price={850}
            image="https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800"
          />
        </div>

        <div className="text-center mt-10">
          <Link
            to="/rooms"
            className="text-yellow-600 font-semibold text-lg hover:underline"
          >
            View All Rooms →
          </Link>
        </div>
      </section>

      {/* ============================
          CTA BANNER
      ============================= */}
      <section className="bg-yellow-600 text-white py-16 mt-10 text-center">
        <h2 className="text-3xl font-bold">Book Your Stay Today</h2>
        <p className="mt-2 text-lg">Luxury, comfort, and unforgettable experiences.</p>
        <Link
          to="/rooms"
          className="mt-4 inline-block bg-black px-6 py-3 rounded-md hover:bg-gray-800"
        >
          Choose a Room
        </Link>
      </section>

      {/* ============================
          CONTACT FORM
      ============================= */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-6">Get in Touch</h2>
        <ContactForm />
      </section>

    </div>
  );
}
