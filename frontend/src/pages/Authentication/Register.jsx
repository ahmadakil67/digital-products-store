import React, { useState } from "react";
import { Link, useNavigate } from "react-router"; // ✅ correct import
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import axios from "axios";

const IMGBB_KEY = import.meta.env.VITE_IMGBB_API_KEY;

export default function Register() {
  const nav = useNavigate();
  const { createUser, updateUserProfile } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
    reset,
  } = useForm({ mode: "onTouched" });

  const [profilePic, setProfilePic] = useState("");
  const [uploading, setUploading] = useState(false);
  const pwd = watch("password");

  // Optional image upload (only if key + file provided)
  const handleUploadedImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/png", "image/jpeg", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("profilePicture", { type: "manual", message: "Only PNG, JPG, or WEBP allowed" });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("profilePicture", { type: "manual", message: "Max file size is 2MB" });
      return;
    }
    clearErrors("profilePicture");

    if (!IMGBB_KEY) {
      // No imgbb key? Just skip uploading; user can still register.
      setError("profilePicture", { type: "manual", message: "No upload key configured; skipping upload." });
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("image", file);
      const { data } = await axios.post(
        `https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`,
        formData
      );
      const url = data?.data?.url;
      if (!url) throw new Error("Upload failed");
      setProfilePic(url);
      clearErrors("profilePicture");
    } catch (err) {
      console.error("Image upload error:", err);
      setError("profilePicture", { type: "manual", message: "Upload failed. Try again or skip." });
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      // 1) Create Firebase auth user
      await createUser(data.email, data.password);

      // 2) Update display name + (optional) photo
      await updateUserProfile({
        displayName: data.name,
        photoURL: profilePic || undefined,
      });

      // 3) Reset form and redirect to Home
      reset();
      nav("/", { replace: true }); // ✅ consistent with your login redirect
    } catch (err) {
      // Map common Firebase errors to user-friendly messages
      const map = (code) => {
        switch (code) {
          case "auth/email-already-in-use":
            return "This email is already registered.";
          case "auth/invalid-email":
            return "Invalid email address.";
          case "auth/weak-password":
            return "Password is too weak.";
          default:
            return err?.message || "Registration failed. Please try again.";
        }
      };
      setError("root", { type: "server", message: map(err?.code) });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
      <p className="text-gray-600 mb-6">
        Join DigitalStore to access your purchases and manage digital products easily.
      </p>

      {errors.root?.message && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {errors.root.message}
        </div>
      )}

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Full Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Ahmad Akil"
            className={`mt-1 w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 ${
              errors.name ? "border-red-400 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
            }`}
            aria-invalid={!!errors.name}
            {...register("name", {
              required: "Full name is required",
              minLength: { value: 2, message: "Name must be at least 2 characters" },
            })}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>

        {/* Profile Picture (optional) */}
        <div>
          <label htmlFor="profilePicture" className="block text-sm font-medium text-gray-700">
            Profile Picture (optional)
          </label>
          <input
            id="profilePicture"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5"
            onChange={handleUploadedImage}
          />
          {uploading && <p className="mt-1 text-sm text-gray-500">Uploading image…</p>}
          {errors.profilePicture && (
            <p className="mt-1 text-sm text-red-600">{errors.profilePicture.message}</p>
          )}
          {profilePic && (
            <div className="mt-2">
              <img
                src={profilePic}
                alt="Preview"
                className="h-16 w-16 rounded object-cover border border-gray-200"
              />
            </div>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="akil@example.com"
            className={`mt-1 w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 ${
              errors.email ? "border-red-400 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
            }`}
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
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className={`mt-1 w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 ${
              errors.password ? "border-red-400 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
            }`}
            aria-invalid={!!errors.password}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Minimum 6 characters" },
            })}
          />
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            className={`mt-1 w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 ${
              errors.confirmPassword ? "border-red-400 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
            }`}
            aria-invalid={!!errors.confirmPassword}
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (v) => v === pwd || "Passwords do not match",
            })}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Register Button */}
        <button
          type="submit"
          disabled={isSubmitting || uploading}
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed transition"
        >
          {isSubmitting || uploading ? "Creating..." : "Register"}
        </button>
      </form>

      {/* Footer Links */}
      <div className="mt-4 text-sm text-gray-600 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 font-medium hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
