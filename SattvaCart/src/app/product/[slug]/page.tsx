"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Leaf,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { products } from "@/data/products";

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find((p) => p.slug === params.slug);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sattva-50">
        <div className="text-center">
          <p className="text-6xl mb-4">🥭</p>
          <h1 className="text-2xl font-heading font-bold text-earth-800">Product Not Found</h1>
          <Link href="/shop" className="btn-primary inline-block mt-6">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-sattva-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-sattva-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-earth-400">
            <Link href="/" className="hover:text-leaf-700 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/shop" className="hover:text-leaf-700 transition-colors">Shop</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-earth-700 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Product Image */}
          <div>
            <div className="relative rounded-3xl overflow-hidden bg-white shadow-md">
              <Image
                src={product.image}
                alt={product.name}
                width={700}
                height={500}
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-leaf-700 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-red-50 transition-colors group">
                <Heart className="w-5 h-5 text-earth-400 group-hover:text-red-500 transition-colors" />
              </button>
            </div>

            {/* Trust Badges under image */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { icon: <Truck className="w-5 h-5" />, text: "Free Delivery" },
                { icon: <ShieldCheck className="w-5 h-5" />, text: "100% Genuine" },
                { icon: <RotateCcw className="w-5 h-5" />, text: "Easy Returns" },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-3 text-center shadow-sm border border-sattva-100"
                >
                  <div className="text-leaf-600 flex justify-center mb-1">{badge.icon}</div>
                  <p className="text-xs text-earth-600 font-medium">{badge.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.isOrganic && (
                <span className="badge-organic flex items-center gap-1">
                  <Leaf className="w-3 h-3" /> Certified Organic
                </span>
              )}
            </div>

            <h1 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-earth-500">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="flex items-center gap-2 mt-2 text-sm text-earth-400">
              <MapPin className="w-4 h-4 text-leaf-600" />
              <span>Farm: {product.farmLocation}</span>
            </div>

            {/* Price */}
            <div className="mt-6 p-5 bg-leaf-50 rounded-2xl border border-leaf-100">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-earth-900">₹{product.price}</span>
                <span className="text-lg text-earth-400 line-through">₹{product.originalPrice}</span>
                <span className="bg-red-100 text-red-700 text-sm font-bold px-3 py-0.5 rounded-full">
                  {discount}% OFF
                </span>
              </div>
              <p className="text-sm text-earth-500 mt-1">Per {product.unit} (inclusive of all taxes)</p>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="font-heading font-bold text-earth-800 mb-2">About This Product</h3>
              <p className="text-earth-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center border-2 border-sattva-200 rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-sattva-100 transition-colors"
                >
                  <Minus className="w-4 h-4 text-earth-600" />
                </button>
                <span className="px-6 py-3 font-bold text-earth-800 min-w-[60px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-sattva-100 transition-colors"
                >
                  <Plus className="w-4 h-4 text-earth-600" />
                </button>
              </div>
              <button className="flex-1 btn-primary flex items-center justify-center gap-2 text-lg">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart — ₹{product.price * quantity}
              </button>
            </div>

            <button className="mt-3 w-full border-2 border-earth-200 text-earth-700 px-6 py-3 rounded-full font-semibold hover:border-leaf-700 hover:text-leaf-700 transition-all flex items-center justify-center gap-2">
              <Heart className="w-5 h-5" /> Add to Wishlist
            </button>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 lg:mt-24">
            <h2 className="text-2xl font-heading font-bold text-earth-900 mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/product/${p.slug}`} className="card-organic group">
                  <div className="relative overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-earth-800 group-hover:text-leaf-700 transition-colors">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-bold text-earth-900">₹{p.price}</span>
                      <span className="text-sm text-earth-400 line-through">₹{p.originalPrice}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
