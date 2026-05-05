"use client";

import { useState } from "react";
import Link from "next/link";
import { Leaf, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-leaf-50 via-sattva-50 to-earth-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 bg-leaf-700 rounded-full flex items-center justify-center">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-3xl font-heading font-bold text-earth-800">
                Sattva
              </span>
              <span className="text-3xl font-heading font-bold text-leaf-700">
                Cart
              </span>
            </div>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-sattva-100">
          <h1 className="text-2xl font-heading font-bold text-earth-900 text-center">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-earth-400 text-center mt-2 text-sm">
            {isSignUp
              ? "Join 50,000+ organic lovers"
              : "Login to your SattvaCart account"}
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert(isSignUp ? "Account created!" : "Logged in!");
            }}
          >
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-earth-700 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-sattva-200 focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200 outline-none transition-all"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-300" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-sattva-200 focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200 outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-300" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3 rounded-xl border border-sattva-200 focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-earth-300 hover:text-earth-500"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-earth-500">
                  <input type="checkbox" className="rounded border-sattva-300" />
                  Remember me
                </label>
                <a href="#" className="text-leaf-700 font-semibold hover:text-leaf-800">
                  Forgot Password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full btn-primary text-lg flex items-center justify-center gap-2"
            >
              {isSignUp ? "Create Account" : "Login"}{" "}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center text-sm text-earth-400 mt-6">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-leaf-700 font-semibold hover:text-leaf-800"
            >
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>
        </div>

        <p className="text-center text-xs text-earth-400 mt-6">
          By continuing, you agree to SattvaCart&apos;s{" "}
          <a href="#" className="underline">Terms</a> and{" "}
          <a href="#" className="underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
