import { loadStripe } from "@stripe/stripe-js";

// Use your STRIPE_PUBLISHABLE_KEY from env / Vite / CRA
export const stripePromise = loadStripe(import.meta.env.VITE_payment_key);
// or process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY for CRA
