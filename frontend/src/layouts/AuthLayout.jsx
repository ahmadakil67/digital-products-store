import { Outlet, Link } from "react-router";
import logo from "../assets/digital-store-logo.jpg";
import { FiLock, FiShoppingBag, FiCreditCard } from "react-icons/fi";

export default function AuthLayout() {

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-gray-50">
      {/* Left: Auth card */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <img src={logo} alt="DigitalStore" className="h-10 w-10 rounded object-contain" />
            <span className="text-xl font-extrabold text-gray-900">
              Digital<span className="text-blue-600">Store</span>
            </span>
          </Link>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            {/* Child route (Login/Register/Forgot) renders here */}
            <Outlet />
          </div>

          {/* Helper links (optional) */}
          <div className="mt-4 text-center text-sm text-gray-600">
            <span>Having trouble?</span>{" "}
            <a href="/about" className="text-blue-600 hover:underline">Contact support</a>
          </div>
        </div>
      </div>

      {/* Right: Visual panel (hidden on small) */}
     <div className="hidden lg:flex flex-col justify-center items-center relative overflow-hidden">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_10%_10%,#e6f0ff_0%,transparent_60%),radial-gradient(60%_50%_at_90%_20%,#eef7ff_0%,transparent_55%)]" />

        {/* Floating Illustration */}
        <div className="relative z-10 flex flex-col items-center text-blue-600 space-y-8">
          <div className="flex space-x-6 text-6xl">
            <FiShoppingBag className="animate-float-slow" />
            <FiCreditCard className="animate-float-medium" />
            <FiLock className="animate-float-fast" />
          </div>

          <div className="text-center max-w-sm">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Secure, Simple Checkout
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your trusted store for digital products — shop, pay, and download with confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
