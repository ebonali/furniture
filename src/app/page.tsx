import React from "react";
import LandingPageUI from "../components/LandingPageUI";
import { getProducts } from "../lib/wordpress";

// Product sizes mapping
const sizesMap: Record<string, string> = {
  "modern-led-wall-art-shelf": "২৩/৪২ ইঞ্চি",
  "ark-light-shelf": "৩২/১৬ ইঞ্চি",
  "silhouette-flower-wall-decor": "২২/২২ ইঞ্চি",
  "arc-light-vase-shelf": "৩ ফিট × ২১ ইঞ্চি",
  "glow-circle-display": "২০ ইঞ্চি × ৩ ফিট",
};

// Fallback name-based sizes
function getSize(slug: string, name: string): string {
  if (sizesMap[slug]) return sizesMap[slug];
  const n = name.toLowerCase();
  if (n.includes("modern")) return "২৩/৪২ ইঞ্চি";
  if (n.includes("ark")) return "৩২/১৬ ইঞ্চি";
  if (n.includes("silhouette")) return "২২/২২ ইঞ্চি";
  if (n.includes("arc")) return "৩ ফিট × ২১ ইঞ্চি";
  if (n.includes("glow") || n.includes("circle")) return "২০ ইঞ্চি × ৩ ফিট";
  return "স্ট্যান্ডার্ড";
}

const tags = ["হট ডিল 🔥", "বেস্ট সেলার", "জনপ্রিয়", "নতুন ডিজাইন", "লিমিটেড"];

const fallbackProducts = [
  { id: "arc-light-vase-shelf", name: "Arc Light Vase Shelf", price: "৳2,690", priceRaw: "2690", image: "", desc: "শুকনো ফুল বা শোপিস হাইলাইট করার জন্য এই অনন্য ডিজাইনের আর্ক শেলফটি আপনার ঘরের সৌন্দর্য বাড়াবে।" },
  { id: "ark-light-shelf", name: "Ark Light Shelf", price: "৳2,190", priceRaw: "2190", image: "", desc: "মিনিমাল ডিজাইন এবং স্মার্ট লাইটিং এর এক অপূর্ব সংমিশ্রণ, যা অন্দরমহলকে দেয় আধুনিক ছোঁয়া।" },
  { id: "glow-circle-display", name: "Glow Circle Display", price: "৳3,000", priceRaw: "3000", image: "", desc: "চমৎকার গোলাকার এলইডি ডিসপ্লে যা আপনার সাধারণ দেয়ালকে মডার্ন আর্ট গ্যালারিতে রূপান্তর করবে।" },
  { id: "modern-led-wall-art-shelf", name: "Modern LED Wall Art Shelf", price: "৳2,790", priceRaw: "2790", image: "", desc: "সফট এলইডি লাইটিং এর সাহায্যে আপনার ঘরকে চমৎকার ও উষ্ণ লুক দেওয়ার জন্য সেরা পছন্দ।" },
  { id: "silhouette-flower-wall-decor", name: "Silhouette Flower Wall Decor", price: "৳2,000", priceRaw: "2000", image: "", desc: "প্রকৃতির ছোঁয়া এবং শৈল্পিক ডিজাইনের এই ফ্লোরাল সিলুয়েট দেয়ালকে করে তুলবে জীবন্ত।" },
];

export default async function Page() {
  let products: any[] = [];
  try {
    const wpProducts = await getProducts();
    if (wpProducts && wpProducts.length > 0) {
      products = wpProducts.map((p: any, i: number) => {
        const cleanPrice = p.price ? p.price.replace(/<[^>]*>?/gm, '') : "৳0";
        const cleanNumber = cleanPrice.replace(/[^0-9.]/g, '');
        const slug = p.slug || "";
        return {
          id: p.databaseId ? p.databaseId.toString() : slug,
          name: p.name,
          price: cleanPrice,
          priceRaw: cleanNumber,
          image: p.image?.sourceUrl || "",
          size: getSize(slug, p.name),
          desc: "ওয়াম কালার চেন লাইট, ১২মিলি পারটেক্স বোর্ড, প্রিমিয়াম আর্টিফিশিয়াল ফুল ও ইলেকট্রিক সংযোগসহ প্রিমিয়াম ওয়াল ডেকোর।",
          tag: tags[i % tags.length],
        };
      });
    }
  } catch (error) {
    console.error("Failed to load products:", error);
  }

  if (products.length === 0) {
    products = fallbackProducts.map((p, i) => ({
      ...p,
      size: getSize(p.id, p.name),
      tag: tags[i % tags.length],
    }));
  }

  return <LandingPageUI products={products} />;
}
