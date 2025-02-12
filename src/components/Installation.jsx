 
 import React from "react";
import { FaCheckCircle, FaHome, FaTruck, FaShieldAlt, FaPhone } from "react-icons/fa";

const Installation = () => {
  return (
   <section>
    <div className="max-w-[1140px] mx-auto px-[16px]">
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6 mt-8 border border-gray-300">
      {/* Header Section */}
      <h2 className="text-3xl font-bold text-center text-blue-600">
        High-Security Number Plate (HSRP) Installation at Home 
      </h2>
      <p className="text-gray-700 text-center mt-2">
        Get your VIP number plate installed at your doorstep with our secure and hassle-free home installation service.
      </p>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="flex items-center p-4 bg-blue-100 rounded-lg">
          <FaShieldAlt className="text-blue-500 text-3xl mr-3" />
          <p className="text-gray-700 font-medium">High-Security, Tamper-Proof Plates</p>
        </div>
        <div className="flex items-center p-4 bg-green-100 rounded-lg">
          <FaHome className="text-green-500 text-3xl mr-3" />
          <p className="text-gray-700 font-medium">Home Installation Service</p>
        </div>
        <div className="flex items-center p-4 bg-yellow-100 rounded-lg">
          <FaTruck className="text-yellow-500 text-3xl mr-3" />
          <p className="text-gray-700 font-medium">Fast Delivery in 7-8 Days</p>
        </div>
        <div className="flex items-center p-4 bg-red-100 rounded-lg">
          <FaCheckCircle className="text-red-500 text-3xl mr-3" />
          <p className="text-gray-700 font-medium">Government Approved HSRP</p>
        </div>
      </div>

      {/* Booking Section */}
      <div className="text-center mt-8">
        <p className="text-lg text-gray-800">Secure your number plate today and enjoy a worry-free installation!</p>
        <a
          href="/book-installation"
          className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg"
        >
          Book Home Installation 
        </a>
      </div>

      {/* Contact Support */}
      <div className="mt-8 flex items-center max-sm:flex-col justify-between p-4 bg-gray-100 rounded-lg">
        <div className="flex items-center">
          <FaPhone className="text-red-500 text-2xl mr-2" />
          <p className="text-gray-700 font-medium">Need Help?</p>
        </div>
        <a
          href="tel:+919876543210"
          className="bg-red-500 max-sm:w-full text-center max-sm:mt-2 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium"
        >
          Contact Support
        </a>
      </div>
    </div>
    </div>
   </section>
  );
};

export default Installation;
