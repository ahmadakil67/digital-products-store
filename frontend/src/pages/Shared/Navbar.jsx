import React, { useState } from "react";
import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import logo from "../../assets/digital-store-logo.jpg";
import useAuth from "../../hooks/useAuth";
import { toast } from "react-toastify";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logOut, setUser, setLoading, role } = useAuth();

  const handleLogout = async () => {
    try {
      await logOut();
      setUser(null);
      setLoading(false);
      toast.success("Logged out successfully");
    } catch (err) {
      toast.error("Logout failed");
      console.error(err);
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={logo}
              alt="Digital Store Logo"
              className="h-14 w-14 object-contain"
            />
            <span className="text-xl font-bold text-blue-600">
              DigitalStore
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-gray-700 font-medium">

            {/* Common links */}
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/products" className="hover:text-blue-600">Products</Link>
            <Link to="/about" className="hover:text-blue-600">About</Link>

            {/* Admin Links */}
            {role === "admin" && (
              <>
                <Link to="/admin/dashboard" className="hover:text-blue-600">
                  Admin Dashboard
                </Link>
                <Link to="/admin/products" className="hover:text-blue-600">
                  Manage Products
                </Link>
                <Link to="/admin/create-product" className="hover:text-blue-600">
                  Add Product
                </Link>
              </>
            )}

            {/* Customer Links */}
            {role === "customer" && (
              <>
                <Link to="/checkout" className="hover:text-blue-600">Checkout</Link>
                <Link to="/orders" className="hover:text-blue-600">My Orders</Link>
              </>
            )}
          </div>

          {/* Right Side Icons + Auth */}
          <div className="flex items-center space-x-4">

            {/* Cart */}
            <Link to="/cart" className="flex items-center space-x-1">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
              <span className="hidden sm:inline font-medium text-gray-700">
                Cart
              </span>
            </Link>

            {/* Auth Section */}
            {user ? (
              <div className="hidden md:flex items-center space-x-3">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="User Avatar"
                    className="w-8 h-8 rounded-full object-cover border border-gray-300"
                  />
                ) : (
                  <span className="text-sm text-gray-600 font-medium">
                    {user.displayName || "User"}
                  </span>
                )}

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-gray-700 hover:text-blue-600"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="flex flex-col space-y-2 p-4">
            
            {/* Common */}
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/products" className="hover:text-blue-600">Products</Link>

            {/* Admin */}
            {role === "admin" && (
              <>
                <Link to="/admin/dashboard" className="hover:text-blue-600">
                  Admin Dashboard
                </Link>
                <Link to="/admin/products" className="hover:text-blue-600">
                  Manage Products
                </Link>
                <Link to="/admin/create-product" className="hover:text-blue-600">
                  Add Product
                </Link>
              </>
            )}

            {/* Customer */}
            {role === "customer" && (
              <>
                <Link to="/checkout" className="hover:text-blue-600">Checkout</Link>
                <Link to="/orders" className="hover:text-blue-600">My Orders</Link>
              </>
            )}

            <hr className="my-2 border-gray-200" />

            {/* Auth Buttons */}
            {user ? (
              <button
                onClick={handleLogout}
                className="block px-3 py-2 bg-red-500 text-white rounded-lg text-center font-medium hover:bg-red-600 transition"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 border border-blue-600 text-blue-600 rounded-lg text-center font-medium hover:bg-blue-50 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 bg-blue-600 text-white rounded-lg text-center font-medium hover:bg-blue-700 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
