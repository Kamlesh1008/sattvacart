import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  Truck,
  ShieldCheck,
  Sprout,
  Recycle,
  ChevronRight,
  Quote,
} from "lucide-react";
import { products, categories, testimonials } from "@/data/products";

/* ─── Hero ──────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-leaf-50 via-sattva-50 to-earth-50">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-leaf-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-sattva-200/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <span className="badge-organic inline-block mb-6">
              🌿 100% Certified Organic
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-earth-900 leading-tight">
              Farm Fresh
              <span className="text-leaf-700 block">Organic Goodness</span>
              <span className="text-sattva-600 block text-3xl sm:text-4xl lg:text-5xl mt-2">
                Delivered to Your Door
              </span>
            </h1>
            <p className="mt-6 text-lg text-earth-600 leading-relaxed max-w-lg">
              From the lush farms of India to your kitchen — discover premium
              organic mangoes, spices, honey, dry fruits, and more. Pure,
              chemical-free, and packed with love.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary flex items-center gap-2 text-lg">
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/about" className="btn-secondary flex items-center gap-2 text-lg">
                Our Story
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 flex items-center gap-6 text-sm text-earth-500">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-leaf-600" />
                <span>Free Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-leaf-600" />
                <span>Quality Assured</span>
              </div>
              <div className="flex items-center gap-2">
                <Sprout className="w-5 h-5 text-leaf-600" />
                <span>100% Organic</span>
              </div>
            </div>
          </div>

          {/* Hero Image Collage */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <Image
                    src="https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80"
                    alt="Fresh organic mangoes"
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <Image
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80"
                    alt="Organic spices"
                    width={400}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <Image
                    src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80"
                    alt="Pure organic honey"
                    width={400}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <Image
                    src="https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&q=80"
                    alt="Premium dry fruits"
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-leaf-100 rounded-full flex items-center justify-center text-2xl">
                🌾
              </div>
              <div>
                <p className="font-bold text-earth-800">500+ Farmers</p>
                <p className="text-sm text-earth-500">Across 12 states</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Categories ────────────────────────────────────────── */
function Categories() {
  return (
    <section className="section-padding bg-white" id="categories">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge-organic">Shop by Category</span>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900 mt-4">
            Explore Our Organic Range
          </h2>
          <p className="text-earth-500 mt-3 max-w-2xl mx-auto">
            Every product is sourced directly from certified organic farms across India
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group card-organic text-center p-5 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-leaf-50 flex items-center justify-center text-3xl mb-3 group-hover:bg-leaf-100 transition-colors group-hover:scale-110 transform duration-300">
                {cat.icon}
              </div>
              <h3 className="font-semibold text-earth-800 text-sm">{cat.name}</h3>
              <p className="text-xs text-earth-400 mt-1">{cat.productCount} products</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Featured Products ─────────────────────────────────── */
function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section className="section-padding bg-sattva-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="badge-organic">Handpicked for You</span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900 mt-4">
              Featured Products
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-1 text-leaf-700 font-semibold hover:text-leaf-800 transition-colors"
          >
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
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
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-leaf-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full px-2 py-1 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-bold text-earth-700">{product.rating}</span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs text-leaf-600 font-medium uppercase tracking-wide">
                  {product.farmLocation}
                </p>
                <h3 className="font-heading font-bold text-earth-800 text-lg mt-1 group-hover:text-leaf-700 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-earth-400 mt-1">{product.shortDesc}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-earth-900">₹{product.price}</span>
                    <span className="text-sm text-earth-400 line-through ml-2">
                      ₹{product.originalPrice}
                    </span>
                  </div>
                  <span className="text-xs text-earth-400">/{product.unit}</span>
                </div>
                <button className="mt-4 w-full btn-primary text-sm py-2.5">
                  Add to Cart
                </button>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/shop" className="btn-secondary inline-flex items-center gap-2">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Best Sellers ──────────────────────────────────────── */
function BestSellers() {
  const bestSellers = products.slice(4, 8);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge-organic">Customer Favorites</span>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900 mt-4">
            Best Sellers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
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
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="bg-white/90 backdrop-blur text-earth-800 text-xs font-bold px-3 py-1 rounded-full">
                    Save ₹{product.originalPrice - product.price}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-earth-800 group-hover:text-leaf-700 transition-colors">
                  {product.name}
                </h3>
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
                  <span className="text-xl font-bold text-earth-900">₹{product.price}</span>
                  <span className="text-sm text-earth-400 line-through">₹{product.originalPrice}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Why SattvaCart ─────────────────────────────────────── */
function WhyUs() {
  const reasons = [
    {
      icon: <Sprout className="w-8 h-8" />,
      title: "100% Organic",
      description: "Every product is certified organic. No pesticides, no chemicals, no GMOs.",
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Farm to Door",
      description: "Sourced directly from farmers. No middlemen, fresher produce, fair prices.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Quality Tested",
      description: "Lab-tested for purity and safety. FSSAI certified. 100% genuine products.",
    },
    {
      icon: <Recycle className="w-8 h-8" />,
      title: "Eco Packaging",
      description: "Biodegradable, plastic-free packaging. Because we care about the planet.",
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-leaf-800 to-leaf-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="bg-white/10 text-leaf-200 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
            Why Choose Us
          </span>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-4">
            The SattvaCart Difference
          </h2>
          <p className="text-leaf-200 mt-3 max-w-2xl mx-auto">
            We&apos;re not just a store — we&apos;re a movement towards healthier living and sustainable farming
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-leaf-600/50 flex items-center justify-center text-leaf-200 mb-4">
                {reason.icon}
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">{reason.title}</h3>
              <p className="text-leaf-200 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-white/10">
          {[
            { value: "500+", label: "Partner Farmers" },
            { value: "50K+", label: "Happy Customers" },
            { value: "200+", label: "Organic Products" },
            { value: "12", label: "States Covered" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl lg:text-4xl font-heading font-bold text-white">{stat.value}</p>
              <p className="text-leaf-300 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ──────────────────────────────────────── */
function Testimonials() {
  return (
    <section className="section-padding bg-sattva-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="badge-organic">What People Say</span>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900 mt-4">
            Loved by Thousands
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="card-organic p-6 relative">
              <Quote className="w-8 h-8 text-leaf-200 absolute top-4 right-4" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-earth-600 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-sattva-100">
                <div className="w-10 h-10 rounded-full bg-leaf-700 flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-earth-800">{t.name}</p>
                  <p className="text-xs text-earth-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ────────────────────────────────────────── */
function CtaBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600&q=80"
          alt="Organic farm"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-earth-900/70" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center px-4 py-20 lg:py-28">
        <h2 className="text-3xl lg:text-5xl font-heading font-bold text-white">
          Ready to Go Organic?
        </h2>
        <p className="text-lg text-sattva-200 mt-4 max-w-2xl mx-auto">
          Join 50,000+ families who have made the switch to organic living with SattvaCart.
          Use code <span className="font-bold text-leaf-300">SATTVA10</span> for 10% off your first order.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/shop" className="btn-primary text-lg">
            Start Shopping 🛒
          </Link>
          <Link href="/contact" className="bg-white/10 backdrop-blur border border-white/30 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all">
            Talk to Us
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Home Page ─────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <BestSellers />
      <WhyUs />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
