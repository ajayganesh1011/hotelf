import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl w-full mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-800">Raynott Hotels</h1>

        <ul className="flex items-center gap-6 text-gray-700 font-medium">
          <Link to="/">Home</Link>
          <Link to="/rooms">Rooms</Link>
          <Link to="/booking">Booking</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

          {!user ? (
            <>
              <Link to="/login" className="text-blue-600">Login</Link>
              <Link to="/register" className="px-4 py-2 bg-blue-600 text-white rounded-md">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="text-green-700">{user?.name}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded-md"
              >
                Logout
              </button>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
