import { Product } from "./billing.types"

export const PRODUCTS: Product[] = [
  {
    id: process.env.NODE_ENV === "production" ? "03a78347-76ce-4069-bde5-28cfb3bc1d4e" : "76979005-6b36-4e39-845d-46e353b14625",
    type: "starter",
    name: "Starter",
    price: 12,
    credits: 5,
    perCreditPrice: 2.40,
    badge: null,
  },
  {
    id: process.env.NODE_ENV === "production" ? "c23d6ea7-4cf7-4b8b-a726-9440a300ed6b" : "d4a1aa1b-ef3e-4757-a15a-6f64f3dc693f",
    type: "growth",
    name: "Growth",
    price: 29,
    credits: 20,
    perCreditPrice: 1.45,
    badge: "Best value",
  },
]

export const productFeatures = [
  "Credits never expire across months",
  "Full timestamped view & approval logs",
  "One-time checkout with zero recurring fees",
]
