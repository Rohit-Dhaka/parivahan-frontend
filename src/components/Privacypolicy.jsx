import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center ">
      <div className="max-w-[1140px] mx-auto px-[16px]">
          <div className="bg-white shadow-xl rounded-xl max-w-4xl w-full md:p-10 p-5 border border-gray-200 my-6">
          
            {/* Header Section */}
            <h1 className="text-5xl font-extrabold text-indigo-700 text-center mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600 text-center mb-4">
              Last Updated: <span className="font-semibold text-indigo-700">[Insert Date]</span>
            </p>
            <div className="border-b-2 border-gray-300 mb-6"></div>
            {/* Privacy Content */}
            <div className="space-y-6">
              <p className="text-gray-700 text-lg leading-relaxed">
                {/* Welcome to <span className="font-semibold text-indigo-700">[Your Company Name]</span>. */}
                 We are committed to protecting your
                privacy and ensuring the security of your personal data while providing high-security
                number plates for vehicles.
              </p>
              <div className="p-4 bg-indigo-100 border-l-4 border-indigo-500 rounded-lg">
                <p className="text-gray-700 font-semibold">What Information We Collect:</p>
                <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                  <li>Vehicle Registration Details</li>
                  <li>Owner’s Name & Contact Information</li>
                  <li>Billing & Transaction Data</li>
                </ul>
              </div>
              <div className="p-4 bg-blue-100 border-l-4 border-blue-500 rounded-lg">
                <p className="text-gray-700 font-semibold">How We Secure Your Data:</p>
                <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                  <li>SSL Encryption & Secure Databases</li>
                  <li>Verified Payment Gateways</li>
                  <li>Strict Access Control Policies</li>
                </ul>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Your data will never be sold or misused. We only share information
                with trusted third-party service providers for verification and legal compliance.
              </p>
            </div>
            {/* Footer Section */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">For any questions, reach out to our support team.</p>
              <p className="text-gray-500 text-sm mt-2">
                © {new Date().getFullYear()} . All Rights Reserved.
              </p>
            </div>
          </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
