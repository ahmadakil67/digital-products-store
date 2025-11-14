import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router"; // or react-router-dom, depending on your setup
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { motion } from "framer-motion";
import { FiDollarSign, FiTag, FiArrowLeft } from "react-icons/fi";
import CartContext from "../../contexts/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // NEW: modal visibility state
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    axiosSecure
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data.product);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id, axiosSecure]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20 text-gray-500">
        Product not found.
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      productId: product._id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url,
    });

    // Show confirmation modal
    setShowConfirmModal(true);
  };

  return (
    <>
      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto px-6 py-10"
      >
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
        >
          <FiArrowLeft />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-80 rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 text-gray-700">
              <FiTag className="text-blue-600" />
              <span>{product.category}</span>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            <div className="text-3xl font-bold text-blue-600 flex items-center gap-2 my-3">
              <FiDollarSign />
              {Number(product.price).toFixed(2)}
            </div>

            <button
              onClick={handleAddToCart}
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-semibold shadow"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </motion.div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 mx-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Added to cart
            </h2>
            <p className="text-gray-600 mb-6">
              <span className="font-medium">{product.name}</span> has been added
              to your cart.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 text-sm font-medium"
              >
                Continue Shopping
              </button>

              <Link
                to="/cart"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium inline-flex items-center justify-center"
                onClick={() => setShowConfirmModal(false)}
              >
                Go to Cart
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
