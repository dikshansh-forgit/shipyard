// app/data/products.ts

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
    image: "/shipyard/products/wave-runner.jpg",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
    image: "/shipyard/products/pulse-buds.jpg",
  },
  {
    id: "trail-stride",
    name: "Trail Stride",
    tagline: "All-terrain grip for wet rocks and dirt paths.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4cc38a",
    description:
      "Built with deep rubber lugs and a water-repellent mesh shell for unpredictable weather.",
    specs: ["Vibram outsole", "Water-repellent", "Reinforced toe", "360g per shoe"],
    image: "/shipyard/products/trail-stride.jpg",
  },
  {
    id: "studio-cans",
    name: "Studio Cans",
    tagline: "Over-ear headphones tuned for focus.",
    price: 199,
    category: "Audio",
    emoji: "🎵",
    accent: "#ff6c8c",
    description:
      "Plush memory-foam earcups paired with 40mm drivers for crisp vocals and zero ear fatigue.",
    specs: ["40mm drivers", "35h battery", "Bluetooth 5.3", "3.5mm wired mode"],
    image: "/shipyard/products/studio-cans.jpg",
  },
  {
    id: "chrono-band",
    name: "Chrono Band",
    tagline: "Minimalist fitness and sleep tracker.",
    price: 119,
    category: "Wearables",
    emoji: "⌚",
    accent: "#ffb84d",
    description:
      "Tracks heart rate, recovery, and GPS runs in a featherweight anodized aluminum frame.",
    specs: ["Built-in GPS", "10-day battery", "5ATM waterproof", "AMOLED display"],
    image: "/shipyard/products/chrono-band.jpg",
  },
  {
    id: "halo-ring",
    name: "Halo Ring",
    tagline: "Screen-free health tracking on your finger.",
    price: 249,
    category: "Wearables",
    emoji: "💍",
    accent: "#5ec4d4",
    description:
      "Titanium smart ring that monitors sleep stages, body temperature, and daily readiness.",
    specs: ["Grade-5 titanium", "7-day battery", "Waterproof 100m", "2.6g weight"],
    image: "/shipyard/products/halo-ring.jpg",
  },
  {
    id: "pocket-beam",
    name: "Pocket Beam",
    tagline: "Compact USB-C power bank with fast charge.",
    price: 59,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#ff8c5a",
    description:
      "Slip 10,000mAh of 45W PD power into your jacket pocket to top up laptops and phones.",
    specs: ["10,000mAh capacity", "45W USB-C PD", "LED charge meter", "195g weight"],
    image: "/shipyard/products/pocket-beam.jpg",
  },
  {
    id: "key-deck-mini",
    name: "KeyDeck Mini",
    tagline: "Hot-swappable 65% mechanical keyboard.",
    price: 139,
    category: "Gadgets",
    emoji: "⌨️",
    accent: "#7c8aa6",
    description:
      "Gasket-mounted typing feel with tactile switches and tri-mode wireless connectivity.",
    specs: ["65% layout", "Hot-swappable PCB", "PBT keycaps", "USB-C & Bluetooth"],
    image: "/shipyard/products/key-deck-mini.jpg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
  