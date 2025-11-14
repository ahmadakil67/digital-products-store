import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router"; // ✅ fix import
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth"; // uses your AuthProvider/AuthContext

export default function Login() {
  const { signIn, signInWithGoogle } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const redirectTo = loc.state?.from || "/"; // default after login

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({ mode: "onTouched" });

  const [showPwd, setShowPwd] = useState(false);

  const mapFirebaseError = (code) => {
    switch (code) {
      case "auth/invalid-email":
        return "Invalid email address.";
      case "auth/user-disabled":
        return "This account has been disabled.";
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "Incorrect email or password.";
      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";
      default:
        return "Login failed. Please try again.";
    }
  };

  const onSubmit = async ({ email, password }) => {
    try {
      await signIn(email, password);
      nav(redirectTo, { replace: true });
    } catch (err) {
      const msg = mapFirebaseError(err?.code);
      setError("root", { type: "server", message: msg });
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithGoogle();
      nav(redirectTo, { replace: true });
    } catch (err) {
      console.error("Google sign-in error:", err);
      setError("root", {
        type: "server",
        message: "Google sign-in failed. Please try again.",
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
      <p className="text-gray-600 mb-6">
        Sign in to access your digital products and orders.
      </p>

      {/* top-level error */}
      {errors.root?.message && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {errors.root.message}
        </div>
      )}

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className={`mt-1 w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2
              ${errors.email ? "border-red-400 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"}`}
            aria-invalid={!!errors.email}
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
            })}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPwd ? "text" : "password"}
              placeholder="••••••••"
              className={`mt-1 w-full border rounded-lg px-4 py-2.5 pr-12 focus:outline-none focus:ring-2
                ${errors.password ? "border-red-400 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"}`}
              aria-invalid={!!errors.password}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700"
              aria-label={showPwd ? "Hide password" : "Show password"}
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed transition"
        >
          {isSubmitting ? "Processing..." : "Login"}
        </button>

        {/* Or divider */}
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-400">or</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Google sign-in */}
        <button
          type="button"
          onClick={handleGoogle}
          className="w-full border border-gray-300 bg-white py-2.5 rounded-lg font-medium hover:bg-gray-50 transition"
        >
          Continue with Google
        </button>
      </form>

      {/* Extra Links */}
      <div className="mt-4 text-sm text-gray-600 flex justify-between items-center">
        <Link to="/forgot-password" className="hover:text-blue-600">
          Forgot Password?
        </Link>
        <Link to="/register" className="text-blue-600 font-medium hover:underline">
          Create Account
        </Link>
      </div>
    </div>
  );
}
