import Image from "next/image";
import Link from "next/link";
import { Sprout, Users, Award, Heart, Truck, Recycle, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-sattva-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-leaf-800 to-earth-800 text-white py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600&q=80"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto text-center px-4">
          <span className="bg-white/10 text-leaf-200 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
            Our Story
          </span>
          <h1 className="text-4xl lg:text-6xl font-heading font-bold mt-6">
            From Farm to Your Family
          </h1>
          <p className="text-lg text-sattva-200 mt-6 max-w-2xl mx-auto leading-relaxed">
            SattvaCart was born from a simple belief — every family deserves access
            to pure, organic food. We connect you directly with India&apos;s finest
            organic farmers.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-organic">Our Mission</span>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900 mt-4">
                Making Organic Accessible & Affordable
              </h2>
              <p className="text-earth-600 mt-4 leading-relaxed">
                We started SattvaCart with one goal: to eliminate the middlemen
                between organic farmers and health-conscious families. Every product
                on our platform is traceable to the farm it came from.
              </p>
              <p className="text-earth-600 mt-4 leading-relaxed">
                &quot;Sattva&quot; in Sanskrit means purity, goodness, and truth. That&apos;s
                what we stand for — pure food, good practices, and transparent
                sourcing.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: <Sprout className="w-6 h-6" />, label: "100% Organic" },
                  { icon: <Users className="w-6 h-6" />, label: "500+ Farmers" },
                  { icon: <Award className="w-6 h-6" />, label: "FSSAI Certified" },
                  { icon: <Heart className="w-6 h-6" />, label: "50K+ Families" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-leaf-50 rounded-xl"
                  >
                    <div className="text-leaf-700">{item.icon}</div>
                    <span className="font-semibold text-earth-700 text-sm">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80"
                alt="Organic farm"
                width={600}
                height={400}
                className="rounded-3xl shadow-2xl object-cover w-full h-[400px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-[200px]">
                <p className="text-3xl font-heading font-bold text-leaf-700">Since</p>
                <p className="text-4xl font-heading font-bold text-earth-800">2020</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="badge-organic">Our Values</span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900 mt-4">
              What We Believe In
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Sprout className="w-8 h-8" />,
                title: "Purity First",
                desc: "No chemicals, no pesticides, no shortcuts. Every product is certified organic and lab-tested for purity.",
              },
              {
                icon: <Truck className="w-8 h-8" />,
                title: "Direct from Farms",
                desc: "We work directly with 500+ organic farmers across 12 Indian states. No middlemen, fresher produce, fair prices.",
              },
              {
                icon: <Recycle className="w-8 h-8" />,
                title: "Sustainability",
                desc: "Eco-friendly packaging, carbon-neutral delivery, and support for regenerative farming practices.",
              },
            ].map((v, i) => (
              <div
                key={i}
                className="text-center p-8 rounded-2xl border border-sattva-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 mx-auto bg-leaf-50 rounded-2xl flex items-center justify-center text-leaf-700 mb-4">
                  {v.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-earth-800 mb-3">
                  {v.title}
                </h3>
                <p className="text-earth-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farmers Section */}
      <section className="section-padding bg-sattva-50" id="farmers">
        <div className="max-w-7xl mx-auto text-center">
          <span className="badge-organic">Our Farmers</span>
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-earth-900 mt-4">
            The Hands Behind Your Food
          </h2>
          <p className="text-earth-500 mt-3 max-w-2xl mx-auto">
            We partner with over 500 organic farmers across India, ensuring fair
            trade practices and sustainable livelihoods.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { region: "Maharashtra", specialty: "Alphonso Mangoes", farmers: 120 },
              { region: "Kashmir", specialty: "Saffron & Dry Fruits", farmers: 45 },
              { region: "Kerala", specialty: "Spices & Coconut Oil", farmers: 90 },
              { region: "Meghalaya", specialty: "Turmeric & Honey", farmers: 65 },
            ].map((farm, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm border border-sattva-100"
              >
                <p className="text-3xl font-heading font-bold text-leaf-700">{farm.farmers}+</p>
                <p className="font-semibold text-earth-800 mt-2">{farm.region}</p>
                <p className="text-sm text-earth-400 mt-1">{farm.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-leaf-800 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-heading font-bold">
            Join the Organic Revolution
          </h2>
          <p className="text-leaf-200 mt-3">
            Start your journey towards healthier, more sustainable living today.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 bg-white text-leaf-800 px-8 py-3 rounded-full font-semibold hover:bg-sattva-100 transition-colors"
          >
            Explore Products <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
