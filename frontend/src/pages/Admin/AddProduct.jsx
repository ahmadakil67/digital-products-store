import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import {
  FiBox,
  FiDollarSign,
  FiImage,
  FiType,
  FiCheckCircle,
} from "react-icons/fi";
import useAxiosSecure from "../../hooks/useAxiosSecure";

// ---------- Reusable text input ----------
const InputField = ({
  icon,
  label,
  name,
  placeholder,
  type = "text",
  register,
  error,
  ...rest
}) => (
  <div>
    <label className="font-semibold text-gray-700 block mb-1">{label}</label>
    <div className="relative">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
        {icon}
      </span>
      <input
        type={type}
        {...register(name, { required: `${label} is required` })}
        placeholder={placeholder}
        className={`w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 transition ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        {...rest}
      />
    </div>
    {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
  </div>
);

const imageHostingKey = import.meta.env.VITE_IMGBB_API_KEY;
const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${imageHostingKey}`;

export default function AddProduct() {
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null); // actual file for upload
  const axiosSecure = useAxiosSecure();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // Preview image (for UI only)
  const handleImagePreview = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setImageFile(file);
    }
  };

  const onSubmit = async (data) => {
    if (!imageFile) {
      toast.error("Please upload a product image");
      return;
    }

    const productBase = {
      name: data.name,
      description: data.description,
      price: Number(data.price),
      category: data.category,
    };

    // Confirm before uploading + saving
    const result = await Swal.fire({
      title: "Confirm Product Creation",
      html: `
        <div style="text-align:left">
          <p><strong>Name:</strong> ${productBase.name}</p>
          <p><strong>Category:</strong> ${productBase.category}</p>
          <p><strong>Price:</strong> $${productBase.price}</p>
          <p><strong>Description:</strong> ${productBase.description}</p>
        </div>
      `,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "Create Product",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#2563eb",
    });

    if (!result.isConfirmed) return;

    try {
      // 1) Upload image to imgbb
      const formData = new FormData();
      formData.append("image", imageFile);

      const imgRes = await fetch(imageUploadUrl, {
        method: "POST",
        body: formData,
      });

      const imgData = await imgRes.json();

      if (!imgData.success) {
        console.error("Image upload failed:", imgData);
        toast.error("Image upload failed. Please try again.");
        return;
      }

      const imageUrl = imgData.data.display_url;

      // 2) Create product in your backend
      const productPayload = {
        ...productBase,
        image_url: imageUrl,
      };

      const res = await axiosSecure.post("/products", productPayload);

      if (res.data?.success) {
        toast.success("Product created successfully!");
        reset();
        setPreview(null);
        setImageFile(null);
      } else {
        toast.error(res.data?.message || "Failed to add product");
      }
    } catch (error) {
      console.error("Error creating product:", error);
      toast.error("Something went wrong while adding the product");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10"
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center gap-3">
        <FiBox className="text-blue-600" /> Add New Product
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Product Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            icon={<FiType />}
            label="Product Name"
            name="name"
            placeholder="Ex: Mastering React"
            register={register}
            error={errors.name}
          />

          <div>
            <label className="font-semibold text-gray-700 block mb-1">
              Category
            </label>
            <select
              {...register("category", { required: "Category is required" })}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                errors.category ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Select Category</option>
              <option value="ebook">eBook</option>
              <option value="course">Course</option>
              <option value="software">Software</option>
              <option value="template">Template</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm">
                {errors.category.message}
              </p>
            )}
          </div>

          <InputField
            icon={<FiDollarSign />}
            label="Price"
            name="price"
            type="number"
            placeholder="Ex: 29.99"
            register={register}
            error={errors.price}
            step="0.01"
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold text-gray-700 block mb-1">
            Description
          </label>
          <textarea
            {...register("description", {
              required: "Description is required",
            })}
            placeholder="Describe the product..."
            className={`w-full p-3 h-32 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
              errors.description ? "border-red-500" : "border-gray-300"
            }`}
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Image upload + preview (file only, no URL field) */}
        <div>
          <label className="font-semibold text-gray-700 block mb-2">
            Upload Image
          </label>
          <div className="flex items-center gap-6 flex-wrap">
            <label className="cursor-pointer bg-blue-50 border-2 border-dashed border-blue-300 p-6 rounded-xl flex flex-col items-center justify-center w-40 h-40 hover:bg-blue-100 transition">
              <FiImage className="text-blue-600 text-3xl mb-2" />
              <span className="text-sm text-gray-600">Choose Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImagePreview}
                className="hidden"
              />
            </label>

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-40 h-40 object-cover rounded-lg shadow border"
              />
            )}
          </div>
          {!imageFile && (
            <p className="text-red-500 text-sm mt-2">
              * Product image is required
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-4 rounded-lg text-lg font-bold flex items-center justify-center gap-3 hover:bg-blue-700 transition"
        >
          <FiCheckCircle />
          Create Product
        </button>
      </form>
    </motion.div>
  );
}
