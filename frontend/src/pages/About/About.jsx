import React from "react";
import { Link } from "react-router";
import { ShieldCheck, Zap, Globe2, Users } from "lucide-react"; // icons for style

export default function About() {
  return (
    <section className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          About <span className="text-blue-600">DigitalStore</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-12">
          DigitalStore is your one-stop platform for eBooks, software, and online courses.  
          We simplify buying and selling digital products — fast, secure, and borderless.
        </p>

        {/* Core Values / Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          <div className="bg-white shadow-sm hover:shadow-md rounded-xl p-6 border border-gray-100 transition">
            <ShieldCheck className="w-10 h-10 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Secure Payments</h3>
            <p className="text-gray-600 text-sm">
              Powered by Stripe for safe, transparent, and instant checkout.
            </p>
          </div>

          <div className="bg-white shadow-sm hover:shadow-md rounded-xl p-6 border border-gray-100 transition">
            <Zap className="w-10 h-10 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Instant Access</h3>
            <p className="text-gray-600 text-sm">
              Download or access your digital purchases immediately after payment.
            </p>
          </div>

          <div className="bg-white shadow-sm hover:shadow-md rounded-xl p-6 border border-gray-100 transition">
            <Users className="w-10 h-10 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Creator Friendly</h3>
            <p className="text-gray-600 text-sm">
              Our platform empowers creators to sell their work globally with ease.
            </p>
          </div>

          <div className="bg-white shadow-sm hover:shadow-md rounded-xl p-6 border border-gray-100 transition">
            <Globe2 className="w-10 h-10 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Global Reach</h3>
            <p className="text-gray-600 text-sm">
              Buyers and sellers from around the world — all in one marketplace.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            Ready to explore our collection?
          </h2>
          <p className="text-gray-600 mb-6">
            Discover amazing digital products created by talented developers and educators.
          </p>
          <Link
            to="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
