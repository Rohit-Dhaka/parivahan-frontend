import React, { useState } from "react";
import { FaBox, FaShippingFast, FaCheckCircle, FaPhone } from "react-icons/fa";

const TrackOrder = () => {
  const [status, setStatus] = useState(2); // Change status from 0 (Ordered) to 3 (Delivered)

  const steps = [
    { id: 0, label: "Order Placed", icon: <FaBox />, color: "bg-blue-500" },
    { id: 1, label: "Packed", icon: <FaBox />, color: "bg-purple-500" },
    { id: 2, label: "Shipped", icon: <FaShippingFast />, color: "bg-yellow-500" },
    { id: 3, label: "Delivered", icon: <FaCheckCircle />, color: "bg-green-500" },
  ];

  return (
    <section className="py-10 bg-gray-50">
    <div className="max-w-[1140px] mx-auto px-4">
      <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-6 border border-gray-200">
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Track Your Order 🚚
        </h2>
  
        {/* Progress Steps */}
        <div className="relative flex items-center justify-between mb-8 flex-wrap md:flex-nowrap">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center w-1/4 min-w-[80px] sm:w-1/5">
              <div
                className={`w-12 h-12 flex items-center justify-center text-white rounded-full transition-all duration-300 ${
                  status >= index ? step.color : "bg-gray-300"
                }`}
              >
                {step.icon}
              </div>
              <p className="mt-2 text-center text-xs sm:text-sm font-semibold text-gray-700">{step.label}</p>
            </div>
          ))}
        </div>
  
        {/* Delivery Estimate */}
        <div className="text-center mt-4">
          <p className="text-lg font-medium text-gray-700">
            Estimated Delivery: <span className="text-green-600 font-bold">7 Days</span>
          </p>
          <p className="text-gray-500 text-sm">Your package is on its way! 📦</p>
        </div>
  
        {/* Support Section */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between p-4 bg-gray-100 rounded-lg">
          <div className="flex items-center mb-4 sm:mb-0">
            <FaPhone className="text-red-500 text-2xl mr-2" />
            <p className="text-gray-700 font-medium">Need Help?</p>
          </div>
          <a
            href="tel:+919876543210"
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  </section>
  
  );
};

export default TrackOrder;
