"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll get back to you within 24 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-sattva-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-leaf-800 to-leaf-700 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold">Get in Touch</h1>
          <p className="text-leaf-200 mt-3 text-lg">
            Have a question? We&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            {[
              {
                icon: <Phone className="w-6 h-6" />,
                title: "Call Us",
                content: "+91 98765 43210",
                subtitle: "Mon-Sat, 9am-7pm IST",
              },
              {
                icon: <Mail className="w-6 h-6" />,
                title: "Email Us",
                content: "hello@sattvacart.com",
                subtitle: "We reply within 24 hours",
              },
              {
                icon: <MapPin className="w-6 h-6" />,
                title: "Visit Us",
                content: "SattvaCart HQ",
                subtitle: "Andheri West, Mumbai, Maharashtra 400058",
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: "Working Hours",
                content: "Mon-Sat: 9:00 AM - 7:00 PM",
                subtitle: "Sunday: 10:00 AM - 4:00 PM",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm border border-sattva-100 flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-leaf-50 rounded-xl flex items-center justify-center text-leaf-700 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-earth-800">{item.title}</h3>
                  <p className="text-earth-700 font-medium mt-1">{item.content}</p>
                  <p className="text-sm text-earth-400 mt-0.5">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 lg:p-10 shadow-sm border border-sattva-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-leaf-50 rounded-xl flex items-center justify-center text-leaf-700">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-bold text-earth-800">
                    Send us a Message
                  </h2>
                  <p className="text-sm text-earth-400">
                    Fill in the form and we&apos;ll get back to you shortly
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-sattva-200 focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200 outline-none transition-all bg-sattva-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-sattva-200 focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200 outline-none transition-all bg-sattva-50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-earth-700 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-xl border border-sattva-200 focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200 outline-none transition-all bg-sattva-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-earth-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us more about your query..."
                    className="w-full px-4 py-3 rounded-xl border border-sattva-200 focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200 outline-none transition-all bg-sattva-50 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary flex items-center gap-2 text-lg"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Quick */}
        <div className="mt-16">
          <h2 className="text-2xl font-heading font-bold text-earth-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              {
                q: "How do I track my order?",
                a: "Once shipped, you'll receive a tracking link via email and SMS.",
              },
              {
                q: "What is your return policy?",
                a: "We offer easy returns within 7 days if you're not satisfied with the quality.",
              },
              {
                q: "Are all products truly organic?",
                a: "Yes! Every product is FSSAI certified and sourced from verified organic farms.",
              },
              {
                q: "Do you deliver across India?",
                a: "We deliver to 500+ cities. Free shipping on orders above ₹499.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 border border-sattva-100"
              >
                <h4 className="font-semibold text-earth-800">{faq.q}</h4>
                <p className="text-sm text-earth-500 mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
