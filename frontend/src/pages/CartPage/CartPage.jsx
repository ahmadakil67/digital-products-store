import React, { useContext } from "react";
import { Link, useNavigate } from "react-router";
import CartContext from "../../contexts/CartContext";


export default function CartPage() {
  const { items, total, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    // go to your checkout route
    navigate(`/checkout/${items[0].productId}`);
  };

  if (!items.length) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold mb-4">Your cart is empty</h1>
        <Link
          to="/products"
          className="inline-block mt-4 text-blue-600 hover:text-blue-800"
        >
          ← Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Subtotal</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.productId} className="border-b last:border-0">
                <td className="px-4 py-3 flex items-center gap-3">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  )}
                  <span className="font-medium">{item.name}</span>
                </td>
                <td className="px-4 py-3">${item.price.toFixed(2)}</td>
                <td className="px-4 py-3">{item.quantity}</td>
                <td className="px-4 py-3">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={clearCart}
          className="text-sm text-gray-600 hover:text-gray-900"
        >
          Clear cart
        </button>

        <div className="flex items-center gap-4">
          <div className="text-lg">
            <span className="font-semibold mr-2">Total:</span>$
            {total.toFixed(2)}
          </div>
          <button
            onClick={handleCheckout}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      <div className="mt-4">
        <Link
          to="/products"
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          ← Continue shopping
        </Link>
      </div>
    </div>
  );
}
