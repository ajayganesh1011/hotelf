import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminDashboard() {
    const [rooms, setRooms] = useState([]);
    const [gallery, setGallery] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal states
    const [roomModal, setRoomModal] = useState({ open: false, room: null });
    const [galleryModal, setGalleryModal] = useState({ open: false, image: null });

    // Fetch all admin data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [roomsRes, galleryRes, bookingsRes, contactsRes] = await Promise.all([
                    API.get("/rooms"),
                    API.get("/gallery"),
                    API.get("/bookings"),
                    API.get("/contact"),
                ]);
                setRooms(roomsRes.data);
                setGallery(galleryRes.data);
                setBookings(bookingsRes.data);
                setContacts(contactsRes.data);
            } catch (err) {
                console.error(err);
                alert("Failed to fetch admin data. Please try again.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // -------------------------
    // Room Functions
    // -------------------------
    const toggleRoomActive = async (roomId, active) => {
        try {
            const res = await API.patch(`/rooms/${roomId}`, { active: !active });
            setRooms((prev) =>
                prev.map((r) => (r._id === roomId ? { ...r, active: res.data.room.active } : r))
            );
        } catch (err) {
            console.error(err);
            alert("Failed to update room status.");
        }
    };

    const deleteRoom = async (roomId) => {
        if (!window.confirm("Are you sure you want to delete this room?")) return;
        try {
            await API.delete(`/rooms/${roomId}`);
            setRooms((prev) => prev.filter((r) => r._id !== roomId));
        } catch (err) {
            console.error(err);
            alert("Failed to delete room.");
        }
    };

    const saveRoom = async (roomData) => {
        try {
            if (roomData._id) {
                // Edit Room
                const res = await API.put(`/rooms/${roomData._id}`, roomData);
                setRooms((prev) =>
                    prev.map((r) => (r._id === roomData._id ? res.data.room : r))
                );
            } else {
                // Add Room
                const res = await API.post("/rooms", roomData);
                setRooms((prev) => [...prev, res.data.room]);
            }
            setRoomModal({ open: false, room: null });
        } catch (err) {
            console.error(err);
            alert("Failed to save room.");
        }
    };

    // -------------------------
    // Gallery Functions
    // -------------------------
    const deleteGalleryImage = async (imgId) => {
        if (!window.confirm("Are you sure you want to delete this image?")) return;
        try {
            await API.delete(`/gallery/${imgId}`);
            setGallery((prev) => prev.filter((img) => img._id !== imgId));
        } catch (err) {
            console.error(err);
            alert("Failed to delete image.");
        }
    };

    const saveGalleryImage = async (imgData) => {
        try {
            if (imgData._id) {
                // Edit image
                const res = await API.put(`/gallery/${imgData._id}`, imgData);
                setGallery((prev) =>
                    prev.map((img) => (img._id === imgData._id ? res.data.image : img))
                );
            } else {
                // Add image
                const res = await API.post("/gallery", imgData);
                setGallery((prev) => [...prev, res.data.image]);
            }
            setGalleryModal({ open: false, image: null });
        } catch (err) {
            console.error(err);
            alert("Failed to save image.");
        }
    };

    if (loading) {
        return (
            <div className="p-6 max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
                <div className="space-y-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-24 bg-gray-200 animate-pulse rounded-md"></div>
                    ))}
                </div>
            </div>
        );
    }

    // -----------------------
    // Inner Components
    // -----------------------
    const RoomCard = ({ room }) => (
        <div className="border p-4 rounded-md flex flex-col justify-between h-full">
            <div>
                <h3 className="text-lg font-semibold">{room.name}</h3>
                <p className="text-sm mb-2">{room.description}</p>
                <p className="mb-2">Price: ${room.price}</p>
                <span
                    className={`px-2 py-1 rounded ${room.active ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
                        }`}
                >
                    {room.active ? "Active" : "Inactive"}
                </span>
            </div>
            <div className="mt-4 flex gap-2">
                <button
                    className={`flex-1 p-2 rounded-md text-white ${room.active ? "bg-red-500" : "bg-green-500"
                        }`}
                    onClick={() => toggleRoomActive(room._id, room.active)}
                >
                    {room.active ? "Deactivate" : "Activate"}
                </button>
                <button
                    className="flex-1 p-2 rounded-md bg-gray-500 text-white"
                    onClick={() => deleteRoom(room._id)}
                >
                    Delete
                </button>
                <button
                    className="flex-1 p-2 rounded-md bg-blue-500 text-white"
                    onClick={() => setRoomModal({ open: true, room })}
                >
                    Edit
                </button>
            </div>
        </div>
    );

    const GalleryCard = ({ image }) => (
        <div className="border rounded-md p-2 flex flex-col">
            <img
                src={image.url}
                alt={image.description}
                className="w-full h-32 object-cover rounded-md mb-2"
            />
            <p className="text-sm mb-2">{image.description}</p>
            <div className="flex gap-2 mt-auto">
                <button
                    className="flex-1 p-2 rounded-md bg-red-500 text-white"
                    onClick={() => deleteGalleryImage(image._id)}
                >
                    Delete
                </button>
                <button
                    className="flex-1 p-2 rounded-md bg-blue-500 text-white"
                    onClick={() => setGalleryModal({ open: true, image })}
                >
                    Edit
                </button>
            </div>
        </div>
    );

    const BookingCard = ({ booking }) => (
        <div className="border p-4 rounded-md shadow">
            <p><strong>User:</strong> {booking.user.name || booking.user.fullName}</p>
            <p><strong>Room:</strong> {booking.room.name}</p>
            <p><strong>Check-in:</strong> {new Date(booking.checkIn).toLocaleDateString()}</p>
            <p><strong>Check-out:</strong> {new Date(booking.checkOut).toLocaleDateString()}</p>
        </div>
    );

    const ContactCard = ({ contact }) => (
        <div className="border p-4 rounded-md shadow">
            <p><strong>Name:</strong> {contact.name}</p>
            <p><strong>Email:</strong> {contact.email}</p>
            <p><strong>Message:</strong> {contact.message}</p>
        </div>
    );

    // -----------------------
    // Modal Components
    // -----------------------
    const RoomModal = ({ open, room, onClose, onSave }) => {
        const [form, setForm] = useState({
            name: room?.name || "",
            description: room?.description || "",
            price: room?.price || 0,
            active: room?.active || false,
            _id: room?._id || null,
        });

        useEffect(() => {
            if (room) setForm({ ...room });
            else setForm({ name: "", description: "", price: 0, active: false, _id: null });
        }, [room]);

        if (!open) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-md w-full max-w-md">
                    <h2 className="text-xl font-bold mb-4">{room ? "Edit Room" : "Add Room"}</h2>
                    <input
                        type="text"
                        placeholder="Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full mb-2 p-2 border rounded"
                    />
                    <textarea
                        placeholder="Description"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        className="w-full mb-2 p-2 border rounded"
                    />
                    <input
                        type="number"
                        placeholder="Price"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                        className="w-full mb-2 p-2 border rounded"
                    />
                    <label className="flex items-center gap-2 mb-2">
                        <input
                            type="checkbox"
                            checked={form.active}
                            onChange={(e) => setForm({ ...form, active: e.target.checked })}
                        />
                        Active
                    </label>
                    <div className="flex gap-2 mt-4">
                        <button
                            className="flex-1 p-2 bg-green-500 text-white rounded"
                            onClick={() => onSave(form)}
                        >
                            Save
                        </button>
                        <button
                            className="flex-1 p-2 bg-gray-500 text-white rounded"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const GalleryModal = ({ open, image, onClose, onSave }) => {
        const [form, setForm] = useState({
            url: image?.url || "",
            description: image?.description || "",
            _id: image?._id || null,
        });

        useEffect(() => {
            if (image) setForm({ ...image });
            else setForm({ url: "", description: "", _id: null });
        }, [image]);

        if (!open) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-md w-full max-w-md">
                    <h2 className="text-xl font-bold mb-4">{image ? "Edit Image" : "Add Image"}</h2>
                    <input
                        type="text"
                        placeholder="Image URL"
                        value={form.url}
                        onChange={(e) => setForm({ ...form, url: e.target.value })}
                        className="w-full mb-2 p-2 border rounded"
                    />
                    <input
                        type="text"
                        placeholder="Description"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        className="w-full mb-2 p-2 border rounded"
                    />
                    <div className="flex gap-2 mt-4">
                        <button
                            className="flex-1 p-2 bg-green-500 text-white rounded"
                            onClick={() => onSave(form)}
                        >
                            Save
                        </button>
                        <button
                            className="flex-1 p-2 bg-gray-500 text-white rounded"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // -----------------------
    // Render Dashboard
    // -----------------------
    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">Contact Messages</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {contacts.map((c) => (
                        <div key={c._id} className="border p-4 rounded-md shadow">
                            <p><strong>Name:</strong> {c.name}</p>
                            <p><strong>Email:</strong> {c.email}</p>
                            <p><strong>Message:</strong> {c.message}</p>
                        </div>
                    ))}
                </div>
            </section>


            {/* Rooms Section */}
            <section className="mb-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">Rooms</h2>
                    <button
                        className="p-2 bg-green-500 text-white rounded"
                        onClick={() => setRoomModal({ open: true, room: null })}
                    >
                        Add Room
                    </button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {rooms.map((room) => (
                        <RoomCard key={room._id} room={room} />
                    ))}
                </div>
            </section>

            {/* Gallery Section */}
            <section className="mb-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">Gallery</h2>
                    <button
                        className="p-2 bg-green-500 text-white rounded"
                        onClick={() => setGalleryModal({ open: true, image: null })}
                    >
                        Add Image
                    </button>
                </div>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {gallery.map((img) => (
                        <GalleryCard key={img._id} image={img} />
                    ))}
                </div>
            </section>

            {/* Bookings Section */}
            <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">Bookings</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {bookings.map((b) => (
                        <BookingCard key={b._id} booking={b} />
                    ))}
                </div>
            </section>

            {/* Contacts Section */}
            <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">Contact Messages</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {contacts.map((c) => (
                        <ContactCard key={c._id} contact={c} />
                    ))}
                </div>
            </section>

            {/* Modals */}
            <RoomModal
                open={roomModal.open}
                room={roomModal.room}
                onClose={() => setRoomModal({ open: false, room: null })}
                onSave={saveRoom}
            />
            <GalleryModal
                open={galleryModal.open}
                image={galleryModal.image}
                onClose={() => setGalleryModal({ open: false, image: null })}
                onSave={saveGalleryImage}
            />
        </div>
    );
}
