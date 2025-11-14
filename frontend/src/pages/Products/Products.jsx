import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiBox,
  FiDollarSign,
  FiArrowRight,
  FiTag,
  FiAlertCircle,
} from "react-icons/fi";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { Link } from "react-router";

const ProductCard = ({ product, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05 }}
    whileHover={{ y: -6, scale: 1.02 }}
    className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden flex flex-col"
  >
    <div className="relative h-48 w-full overflow-hidden">
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
      />
      <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-xs font-semibold bg-white/80 backdrop-blur px-3 py-1 rounded-full text-gray-700">
        <FiTag className="text-blue-500" />
        {product.category}
      </span>
    </div>

    <div className="p-4 flex flex-col gap-2 flex-1">
      <h3 className="font-semibold text-lg text-gray-900">{product.name}</h3>
      <p className="text-sm text-gray-500 flex-1">
        {product.description?.slice(0, 100)}
        {product.description && product.description.length > 100 && "…"}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1 text-blue-600 font-bold text-lg">
          <FiDollarSign />
          <span>{Number(product.price).toFixed(2)}</span>
        </div>
        <button className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800">
          <Link
            to={`/products/${product._id}`}
            className="flex items-center gap-2"
          >
            View details
            <FiArrowRight />
          </Link>
        </button>
      </div>
    </div>
  </motion.div>
);

export default function Products() {
  const axiosSecure = useAxiosSecure();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axiosSecure.get("/products");
        if (!isMounted) return;
        setProducts(res.data?.products || []); // 👈 matches your backend
      } catch (err) {
        console.error("Failed to load products:", err);
        if (!isMounted) return;
        setError("Could not load products. Please try again shortly.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, [axiosSecure]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 flex items-center gap-3">
            <FiBox className="text-blue-600" />
            Our Digital Products
          </h1>
          <p className="mt-2 text-gray-600 max-w-xl">
            Explore eBooks, courses, templates, and software tailored to help
            you grow.
          </p>
        </div>

        <div className="text-sm text-gray-500">
          {products.length > 0 && (
            <span>
              Showing <span className="font-semibold">{products.length}</span>{" "}
              products
            </span>
          )}
        </div>
      </motion.div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading products…</p>
        </div>
      )}

      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <FiAlertCircle className="text-red-500 text-3xl" />
          <p className="text-red-500 text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <FiBox className="text-gray-400 text-3xl" />
          <p className="text-gray-500 text-sm">
            No products available yet. Add some from the admin panel!
          </p>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {products.map((product, index) => (
            <ProductCard
              key={product._id || index}
              product={product}
              index={index}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
