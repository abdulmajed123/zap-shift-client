import React from "react";
import lifeTracking from "../../../assets/live-tracking.png";
import safeDelivery from "../../../assets/safe-delivery.png";

const OurDelivery = () => {
  return (
    <div className="py-12">
      <h2 className="text-2xl font-bold text-center text-primary mb-10">
        Our Delivery Guarantees
      </h2>

      <div className="space-y-8 max-w-5xl mx-auto">
        {/* CARD 1 */}
        <div className="flex flex-col md:flex-row items-center gap-5 bg-white  p-5 rounded-xl">
          <img src={lifeTracking} alt="" className="w-40 h-40 object-contain" />

          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              Live Parcel Tracking
            </h3>
            <p className="text-gray-600 mt-1">
              Stay updated in real-time with live parcel tracking. Monitor every
              step of your shipment from pickup to delivery.
            </p>
          </div>
        </div>

        {/* CARD 2 */}
        <div className=" flex flex-col md:flex-row items-center gap-5 bg-white p-5 rounded-xl">
          <img src={safeDelivery} alt="" className="w-40 h-40 object-contain" />

          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              100% Safe Delivery
            </h3>
            <p className="text-gray-600 mt-1">
              We ensure your parcels are handled with the utmost care and
              delivered securely to their destination. Our reliable process
              guarantees safe and damage-free delivery every time.
            </p>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="flex flex-col md:flex-row items-center gap-5 bg-white p-5 rounded-xl">
          <img src={safeDelivery} alt="" className="w-40 h-40 object-contain" />

          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              24/7 Call Center Support
            </h3>
            <p className="text-gray-600 mt-1">
              Our dedicated support team is available around the clock to assist
              you with any questions, updates, or delivery concerns—anytime you
              need us.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurDelivery;
