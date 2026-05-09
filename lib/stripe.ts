import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-02-24.acacia",
  typescript: true,
});

export const PLANS = {
  FREE: {
    name: "Free",
    price: 0,
    priceId: null,
    missions: 3,
    habits: 3,
    features: [
      "3 active missions",
      "3 habits",
      "Basic dashboard",
      "5 Overseer messages/day",
    ],
  },
  PRO: {
    name: "Pro",
    price: 19,
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    missions: -1,
    habits: -1,
    features: [
      "Unlimited missions",
      "Unlimited habits",
      "Full dashboard",
      "AI Overseer (unlimited)",
      "Money & fitness tracking",
      "Weekly reviews",
      "Priority support",
    ],
  },
  ELITE: {
    name: "Elite",
    price: 49,
    priceId: process.env.STRIPE_ELITE_PRICE_ID,
    missions: -1,
    habits: -1,
    features: [
      "Everything in Pro",
      "Business tracker",
      "Advanced analytics",
      "Deep AI reviews",
      "Pattern detection",
      "Future integrations",
      "Dedicated support",
    ],
  },
};
