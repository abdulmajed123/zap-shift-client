import React from "react";
// import bookingIcon from "../../assets/bookingIcon.png";

const HowItWorks = () => {
  return (
    // <div>
    //   <h2>How it Works</h2>
    //   <div>
    //     <div>
    //       <img src={bookingIcon} alt="" />
    //       <h4>Booking Pick & Drop</h4>
    //       <p>
    //         From personal packages to business shipments — we deliver on time,
    //         every time.
    //       </p>
    //     </div>
    //   </div>
    // </div>
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          How it Works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex justify-center items-center mx-auto mb-4">
              <span className="text-3xl">📦</span>
            </div>
            <h4 className="text-xl font-semibold text-center mb-2">
              Booking Pick & Drop
            </h4>
            <p className="text-gray-600 text-center text-sm">
              Book your pickup and drop with just a few clicks.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="w-16 h-16 bg-green-100 rounded-xl flex justify-center items-center mx-auto mb-4">
              <span className="text-3xl">🚚</span>
            </div>
            <h4 className="text-xl font-semibold text-center mb-2">
              Fast Pickup
            </h4>
            <p className="text-gray-600 text-center text-sm">
              Our rider picks up your parcel from your doorstep.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="w-16 h-16 bg-yellow-100 rounded-xl flex justify-center items-center mx-auto mb-4">
              <span className="text-3xl">📍</span>
            </div>
            <h4 className="text-xl font-semibold text-center mb-2">
              Live Tracking
            </h4>
            <p className="text-gray-600 text-center text-sm">
              Track your parcel anytime with real-time updates.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex justify-center items-center mx-auto mb-4">
              <span className="text-3xl">🎉</span>
            </div>
            <h4 className="text-xl font-semibold text-center mb-2">
              Safe Delivery
            </h4>
            <p className="text-gray-600 text-center text-sm">
              Your parcel is delivered safely and on time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
