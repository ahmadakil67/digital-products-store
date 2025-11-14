import { Link } from "react-router";
import logo from "../../assets/digital-store-logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start space-y-3">
            <Link to="/" className="flex items-center space-x-2">
              <img
                src={logo}
                alt="Digital Store Logo"
                className="h-12 w-12 object-contain rounded"
              />
              <span className="text-lg font-bold text-blue-600">
                DigitalStore
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              A minimal digital marketplace for eBooks, courses, and software.  
              Browse, buy, and manage your products effortlessly.
            </p>
          </div>

          <div className="flex flex-col md:items-center space-y-2">
            <h4 className="font-semibold text-gray-800 mb-2">Quick Links</h4>
            <div className="flex flex-col space-y-1 text-sm">
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link
                to="/products"
                className="hover:text-blue-600 transition-colors"
              >
                Products
              </Link>
              <Link
                to="/checkout"
                className="hover:text-blue-600 transition-colors"
              >
                Checkout
              </Link>
              <Link to="/admin" className="hover:text-blue-600 transition-colors">
                Admin
              </Link>
              <Link to="/about" className="hover:text-blue-600 transition-colors">
                About
              </Link>
            </div>
          </div>

          <div className="flex flex-col md:items-end space-y-3">
            <h4 className="font-semibold text-gray-800 mb-2">Contact</h4>
            <p className="text-sm text-gray-600">
              Email:{" "}
              <a
                href="mailto:support@digitalstore.com"
                className="text-blue-600 hover:underline"
              >
                digitalstore@example.com
              </a>
            </p>
            <div className="flex space-x-4 text-gray-500">
              <a href="#" className="hover:text-blue-600">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="hover:text-blue-600">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-blue-600">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} DigitalStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}