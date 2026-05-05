"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, Truck } from "lucide-react";
import { products } from "@/data/products";

interface CartItem {
  product: (typeof products)[0];
  quantity: number;
}

const initialCart: CartItem[] = [
  { product: products[0], quantity: 2 },
  { product: products[3], quantity: 1 },
  { product: products[6], quantity: 1 },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCart);
  const [couponCode, setCouponCode] = useState("");

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const savings = cartItems.reduce(
    (sum, item) =>
      sum + (item.product.originalPrice - item.product.price) * item.quantity,
    0
  );
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-sattva-50 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="w-24 h-24 bg-sattva-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-sattva-400" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-earth-800">
            Your Cart is Empty
          </h1>
          <p className="text-earth-500 mt-2">
            Looks like you haven&apos;t added anything yet
          </p>
          <Link href="/shop" className="btn-primary inline-flex items-center gap-2 mt-6">
            Start Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sattva-50">
      {/* Header */}
      <div className="bg-white border-b border-sattva-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl lg:text-3xl font-heading font-bold text-earth-900">
            Shopping Cart ({cartItems.length} items)
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-sattva-100 flex gap-4"
              >
                <div className="shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    width={120}
                    height={120}
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="font-heading font-bold text-earth-800 hover:text-leaf-700 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-earth-400 mt-0.5">
                        {item.product.unit} · {item.product.farmLocation}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-2 text-earth-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center border border-sattva-200 rounded-full overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, -1)}
                        className="px-3 py-1.5 hover:bg-sattva-50 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-bold text-earth-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, 1)}
                        className="px-3 py-1.5 hover:bg-sattva-50 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-earth-900">
                        ₹{item.product.price * item.quantity}
                      </p>
                      <p className="text-xs text-earth-400 line-through">
                        ₹{item.product.originalPrice * item.quantity}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-sattva-100 sticky top-32">
              <h3 className="font-heading font-bold text-earth-800 text-lg mb-6">
                Order Summary
              </h3>

              {/* Coupon */}
              <div className="flex gap-2 mb-6">
                <div className="flex-1 flex items-center gap-2 border border-sattva-200 rounded-full px-4 py-2">
                  <Tag className="w-4 h-4 text-earth-400" />
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 text-sm focus:outline-none bg-transparent"
                  />
                </div>
                <button className="bg-leaf-700 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-leaf-800 transition-colors">
                  Apply
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-earth-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-leaf-700">
                  <span>You Save</span>
                  <span>-₹{savings}</span>
                </div>
                <div className="flex justify-between text-earth-600">
                  <span className="flex items-center gap-1">
                    <Truck className="w-4 h-4" /> Delivery
                  </span>
                  <span className={deliveryFee === 0 ? "text-leaf-700 font-semibold" : ""}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-earth-400">
                    Add ₹{499 - subtotal} more for free delivery
                  </p>
                )}
                <hr className="border-sattva-100" />
                <div className="flex justify-between text-lg font-bold text-earth-900">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button className="mt-6 w-full btn-primary text-lg flex items-center justify-center gap-2">
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>

              <Link
                href="/shop"
                className="mt-3 w-full block text-center text-sm text-leaf-700 font-semibold hover:text-leaf-800 transition-colors"
              >
                ← Continue Shopping
              </Link>

              {/* Trust */}
              <div className="mt-6 pt-6 border-t border-sattva-100 flex items-center justify-center gap-4 text-xs text-earth-400">
                <span>🔒 Secure Checkout</span>
                <span>🌿 Eco Packaging</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
