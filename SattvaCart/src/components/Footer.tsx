import Link from "next/link";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  { name: "Instagram", href: "#", icon: "📸" },
  { name: "Facebook", href: "#", icon: "📘" },
  { name: "Twitter", href: "#", icon: "🐦" },
];

const footerLinks = {
  Shop: [
    { name: "All Products", href: "/shop" },
    { name: "Organic Mangoes", href: "/shop?category=mangoes" },
    { name: "Fresh Fruits", href: "/shop?category=fruits" },
    { name: "Spices & Masala", href: "/shop?category=spices" },
    { name: "Honey & Sweeteners", href: "/shop?category=honey" },
    { name: "Dry Fruits", href: "/shop?category=dryfruits" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Our Farmers", href: "/about#farmers" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Contact Us", href: "/contact" },
  ],
  Support: [
    { name: "FAQ", href: "/faq" },
    { name: "Shipping Policy", href: "/shipping" },
    { name: "Return Policy", href: "/returns" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-earth-900 text-sattva-200">
      {/* Newsletter Section */}
      <div className="bg-leaf-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-heading font-bold text-white">
                Join the Organic Movement 🌱
              </h3>
              <p className="text-leaf-100 mt-1">
                Subscribe for exclusive deals, recipes & farm updates
              </p>
            </div>
            <div className="flex w-full lg:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-80 px-5 py-3 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <button className="bg-white text-leaf-800 px-6 py-3 rounded-full font-semibold hover:bg-sattva-100 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-leaf-600 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-heading font-bold text-sattva-100">
                  Sattva
                </span>
                <span className="text-2xl font-heading font-bold text-leaf-400">
                  Cart
                </span>
              </div>
            </Link>
            <p className="text-sattva-300 leading-relaxed mb-6 max-w-sm">
              Bringing the purest organic products from Indian farms to your table.
              Every product is handpicked, certified organic, and delivered fresh.
            </p>
            <div className="flex flex-col gap-3 text-sattva-300">
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-leaf-400 transition-colors">
                <Phone className="w-4 h-4" /> +91 98765 43210
              </a>
              <a href="mailto:hello@sattvacart.com" className="flex items-center gap-2 hover:text-leaf-400 transition-colors">
                <Mail className="w-4 h-4" /> hello@sattvacart.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Mumbai, Maharashtra, India
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-lg mb-4">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sattva-300 hover:text-leaf-400 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-earth-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sattva-400 text-sm">
            © {new Date().getFullYear()} SattvaCart. All rights reserved. Made with 💚 in India.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="text-sattva-400 hover:text-leaf-400 transition-colors text-xl"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
