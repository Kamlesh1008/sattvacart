"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Menu,
  X,
  Search,
  User,
  Leaf,
  Heart,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Categories", href: "/shop#categories" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount] = useState(3);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-sattva-100">
      {/* Top Bar */}
      <div className="bg-leaf-800 text-white text-center text-sm py-1.5 px-4">
        🌿 Free shipping on orders above ₹499 | Use code{" "}
        <span className="font-bold">SATTVA10</span> for 10% off
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-leaf-700 rounded-full flex items-center justify-center group-hover:bg-leaf-600 transition-colors">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-heading font-bold text-earth-800">
                Sattva
              </span>
              <span className="text-2xl font-heading font-bold text-leaf-700">
                Cart
              </span>
              <p className="text-[10px] text-sattva-500 -mt-1 tracking-widest uppercase">
                Pure & Organic
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-earth-700 hover:text-leaf-700 font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-leaf-600 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="p-2 text-earth-600 hover:text-leaf-700 hover:bg-leaf-50 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-earth-600 hover:text-leaf-700 hover:bg-leaf-50 rounded-full transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <Link
              href="/cart"
              className="relative p-2 text-earth-600 hover:text-leaf-700 hover:bg-leaf-50 rounded-full transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/login"
              className="btn-primary text-sm flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link href="/cart" className="relative p-2 text-earth-600">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-earth-700"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden pb-6 border-t border-sattva-100 pt-4 animate-in slide-in-from-top">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-earth-700 hover:text-leaf-700 font-medium py-2 px-3 rounded-lg hover:bg-leaf-50 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-sattva-100 my-2" />
              <Link
                href="/login"
                className="btn-primary text-center text-sm"
                onClick={() => setIsOpen(false)}
              >
                Login / Sign Up
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
