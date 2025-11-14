import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useContext, useState } from "react";
import { useParams } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../contexts/AuthContext";

export default function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  const { productID } = useParams();
  console.log("Product ID:", productID);

  const [error, setError] = useState("");

  const { isPending, data: productInfo = {} } = useQuery({
    queryKey: ["product", productID],
    queryFn: async () => {
      const res = await axiosSecure.get(`/products/${productID}`);
      return res.data;
    },
  });

  if (isPending) {
    return <div>Loading...</div>;
  }
  console.log("Product Info:", productInfo);

  const amount = productInfo.product.price;
  const amountInCents = Math.round(amount * 100);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }
    const card = elements.getElement(CardElement);
    if (card == null) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      setError(error.message);
    } else {
      setError("");
      console.log("[PaymentMethod]", paymentMethod);
    }

    const res = await axiosSecure.post("/create-payment-intent", {
      amountInCents,
      productID,
    });
    console.log("Payment Intent Response:", res);

    const clientSecret = res.data.clientSecret;

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          email: user.email,
          name: user.displayName || "Anonymous",
        },
      },
    });

    if (result.error) {
      setError(result.error.message);
    } else {
      if (result.paymentIntent.status === "succeeded") {
        setError("");
        console.log("Payment Successful!");
        console.log(result);
      }
    }

        await axiosSecure.post("/payments", {
        productId: productID,
        email: user.email,
        amount: productInfo.product.price * 100, // same units as step 1
        paymentMethod: "card",
        transactionId: result.paymentIntent.id,
      });

  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto mt-6 p-6 bg-white rounded-xl shadow space-y-4"
      >
        <div className="p-3 border rounded-lg bg-gray-50">
          <CardElement className="py-3 px-2" />
        </div>

        <button
          type="submit"
          disabled={!stripe}
          className={`w-full py-3 rounded-lg font-semibold text-white transition 
      ${
        stripe
          ? "bg-blue-600 hover:bg-blue-700"
          : "bg-gray-400 cursor-not-allowed"
      }`}
        >
          Pay ${amount}
        </button>
        {error && <div className="text-red-600 mt-2">{error}</div>}
      </form>
    </div>
  );
}
