import { Product } from "./types";

export const INITIAL_INVENTORY: Product[] = [
  {
    id: "p1",
    name: "Aero X-1 Thermal Jacket",
    price: 24999.00,
    category: "Outerwear",
    smartTag: "Trending in Chennai",
    inStock: true,
    location: "Chennai OMR Branch",
    fitScore: 98,
    description: "Engineered for extreme environments, the Aero X-1 uses advanced phase-change materials to regulate your body temperature in any climate.",
    features: ["Thermal regulation technology", "Water-resistant matte finish", "Integrated smartwatch sync"],
    reviews: [
      { user: "Arjun K.", rating: 5, comment: "Kept me warm during my trip to Leh. Excellent fit!" },
      { user: "Sonia M.", rating: 4, comment: "A bit heavy, but definitely high quality." }
    ],
    imageUrl: "/images/p1.png"
  },
  {
    id: "p2",
    name: "Carbon-Lite Running Shoes",
    price: 15499.00,
    category: "Footwear",
    smartTag: "Low Carbon Footprint",
    inStock: true,
    location: "Bangalore Indiranagar",
    fitScore: 92,
    description: "The lightest running shoes in our catalog, featuring a recycled carbon fiber plate for maximum energy return.",
    features: ["Featherweight construction", "Recycled materials", "Superior arch support"],
    reviews: [
      { user: "Rahul S.", rating: 5, comment: "Felt like I was running on clouds. Best PR yet!" }
    ],
    imageUrl: "/images/p2.png"
  },
  {
    id: "p3",
    name: "Synapse Smart Watch",
    price: 36999.00,
    category: "Accessories",
    smartTag: "High Demand",
    inStock: false,
    location: "Warehouse Central",
    fitScore: 85,
    description: "Next-generation wearable with neural-link feedback and advanced health tracking metrics.",
    features: ["Neural health monitoring", "7-day battery life", "Sapphire crystal glass"],
    reviews: [
      { user: "Priya V.", rating: 4, comment: "Display is stunning, but waiting for a restock for my sister." }
    ],
    imageUrl: "/images/p3.png"
  },
  {
    id: "p4",
    name: "Quantum Comfort Hoodie",
    price: 8999.00,
    category: "Apparel",
    smartTag: "AI Recommended",
    inStock: true,
    location: "Mumbai Bandra",
    fitScore: 95,
    description: "The ultimate layering piece. Antimicrobial fabric and zero-gravity weave ensure comfort all day.",
    features: ["Anti-odor properties", "Oversized ergonomic fit", "Sustainably sourced cotton"],
    reviews: [
      { user: "Amit P.", rating: 5, comment: "Softest material I've ever felt. Worth the price." }
    ],
    imageUrl: "/images/p4.png"
  },
];
