"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, SlidersHorizontal, X, ShoppingCart } from "lucide-react";
import { products, categories } from "@/data/products";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result =
      selectedCategory === "all"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    switch (sortBy) {
      case "price-low":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-sattva-50">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-leaf-800 to-leaf-700 text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-5xl font-heading font-bold">
            Our Organic Store
          </h1>
          <p className="text-leaf-200 mt-2 text-lg">
            Handpicked organic products from farms across India
          </p>
          <div className="flex items-center gap-2 mt-4 text-sm text-leaf-300">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Shop</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters — Desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-sattva-100">
                <h3 className="font-heading font-bold text-earth-800 mb-4">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === "all"
                        ? "bg-leaf-700 text-white font-semibold"
                        : "text-earth-600 hover:bg-leaf-50"
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                        selectedCategory === cat.slug
                          ? "bg-leaf-700 text-white font-semibold"
                          : "text-earth-600 hover:bg-leaf-50"
                      }`}
                    >
                      <span>{cat.icon}</span> {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-sattva-100">
                <h3 className="font-heading font-bold text-earth-800 mb-4">Sort By</h3>
                <div className="space-y-2">
                  {[
                    { value: "featured", label: "Featured" },
                    { value: "price-low", label: "Price: Low to High" },
                    { value: "price-high", label: "Price: High to Low" },
                    { value: "rating", label: "Highest Rated" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSortBy(opt.value)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        sortBy === opt.value
                          ? "bg-leaf-700 text-white font-semibold"
                          : "text-earth-600 hover:bg-leaf-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between">
            <p className="text-earth-500 text-sm">{filtered.length} products</p>
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 text-sm font-semibold text-leaf-700 border border-leaf-200 px-4 py-2 rounded-full"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>

          {/* Mobile Filter Drawer */}
          {showFilters && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-earth-800">Filters</h3>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-6 h-6 text-earth-500" />
                  </button>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-earth-700">Category</h4>
                  <button
                    onClick={() => { setSelectedCategory("all"); setShowFilters(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                      selectedCategory === "all" ? "bg-leaf-700 text-white" : "text-earth-600"
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { setSelectedCategory(cat.slug); setShowFilters(false); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                        selectedCategory === cat.slug ? "bg-leaf-700 text-white" : "text-earth-600"
                      }`}
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-earth-500">{filtered.length} products found</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="card-organic group"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={300}
                      className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-leaf-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                    {product.isOrganic && (
                      <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-leaf-700 text-xs font-bold px-2 py-1 rounded-full">
                        🌿 Organic
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-leaf-600 font-medium uppercase tracking-wide">
                      {product.farmLocation}
                    </p>
                    <h3 className="font-heading font-bold text-earth-800 text-lg mt-1 group-hover:text-leaf-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-earth-400 mt-1 line-clamp-2">{product.shortDesc}</p>

                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(product.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-200"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-earth-400 ml-1">({product.reviews})</span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-earth-900">₹{product.price}</span>
                        <span className="text-sm text-earth-400 line-through ml-2">
                          ₹{product.originalPrice}
                        </span>
                      </div>
                      <span className="text-xs bg-red-50 text-red-600 font-bold px-2 py-0.5 rounded-full">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </span>
                    </div>

                    <button className="mt-4 w-full btn-primary text-sm py-2.5 flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" /> Add to Cart
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
