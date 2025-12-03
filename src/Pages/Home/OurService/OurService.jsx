import React from "react";

const OurService = () => {
  return (
    <section className="py-16 bg-gray-700 rounded-4xl mb-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Our Services
          </h2>
          <p className="text-white">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>

        {/* 6 cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <article className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg hover:bg-[#caeb66] hover:text-gray-900 transition text-center duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-blue-100 mx-auto mb-4">
              <span className="text-3xl">⚡</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Express & Standard Delivery
            </h3>
            <p className="text-sm text-gray-600">
              We deliver parcels within 24–72 hours in Dhaka, Chittagong,
              Sylhet, Khulna, and Rajshahi. Express delivery in Dhaka within 4–6
              hours.
            </p>
          </article>

          {/* Card 2 */}
          <article className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg hover:bg-[#caeb66] hover:text-gray-900 transition text-center duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-green-100 mx-auto mb-4">
              <span className="text-3xl">🚀</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Nationwide Delivery</h3>
            <p className="text-sm text-gray-600">
              Nationwide doorstep delivery in every district within 48–72 hours.
            </p>
          </article>

          {/* Card 3 */}
          <article className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg hover:bg-[#caeb66] hover:text-gray-900 transition text-center duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-yellow-100 mx-auto mb-4">
              <span className="text-3xl">📦</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Fulfillment Solution</h3>
            <p className="text-sm text-gray-600">
              Inventory management, packaging, online order processing & after
              sales support.
            </p>
          </article>

          {/* Card 4 */}
          <article className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg hover:bg-[#caeb66] hover:text-gray-900 transition text-center duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-purple-100 mx-auto mb-4">
              <span className="text-3xl">💰</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Cash on Home Delivery
            </h3>
            <p className="text-sm text-gray-600">
              100% secured Cash on Delivery service anywhere in Bangladesh.
            </p>
          </article>

          {/* Card 5 */}
          <article className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg hover:bg-[#caeb66] hover:text-gray-900 transition text-center duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-rose-100 mx-auto mb-4">
              <span className="text-3xl">🏢</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Corporate Logistics Support
            </h3>
            <p className="text-sm text-gray-600">
              Warehousing, inventory and customized corporate logistics
              management.
            </p>
          </article>

          {/* Card 6 */}
          <article className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg hover:bg-[#caeb66] hover:text-gray-900 transition text-center duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-indigo-100 mx-auto mb-4">
              <span className="text-3xl">🔄</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Parcel Return</h3>
            <p className="text-sm text-gray-600">
              Reverse logistics support for returning or exchanging products
              online.
            </p>
          </article>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition">
            Book a Pickup
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurService;
