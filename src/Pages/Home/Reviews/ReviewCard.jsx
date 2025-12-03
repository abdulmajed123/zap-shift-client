import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const { user_photoURL, userName, review: testimonial } = review;
  return (
    // <div className="bg-white shadow-md rounded-2xl p-6 max-w-md border">
    //   <FaQuoteLeft className="text-3xl text-teal-600 mb-3" />

    //   <p className="text-gray-700 text-sm leading-relaxed mb-6">
    //     A posture corrector works by providing support and gentle alignment to
    //     your shoulders, back, and spine, encouraging you to maintain proper
    //     posture throughout the day.
    //   </p>

    //   <h3 className="font-semibold text-gray-900">Awlad Hossin</h3>
    //   <p className="text-xs text-gray-500">Senior Product Designer</p>
    // </div>
    <div className="bg-white shadow-md rounded-2xl p-6 max-w-md border border-white">
      {/* Quote Icon + Text */}
      <FaQuoteLeft className="text-3xl text-teal-600 mb-3" />

      <p className="text-gray-700 text-sm leading-relaxed mb-6">
        {testimonial}
      </p>

      {/* Divider */}
      <div className="w-full border-t border-dashed border-teal-200 my-4"></div>

      {/* Profile Section */}
      <div className="flex items-center gap-4">
        <img
          src={user_photoURL} // Replace with your image
          alt="profile"
          className="w-12 h-12 rounded-full object-cover"
        />

        <div>
          <h3 className="font-semibold text-gray-900">{userName}</h3>
          <p className="text-xs text-gray-500">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
