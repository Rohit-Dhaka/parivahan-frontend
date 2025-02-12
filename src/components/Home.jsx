import React from "react";
import Nmberplate from "../assets/images/vip2.png";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white max-md:py-[40px] lg:py-[60px] py-[80px]">
        <div className="max-w-[1140px] mx-auto px-[16px]">
          <div className="flex flex-row flex-wrap-reverse mx-[-16px] items-center">
            <div className="md:w-6/12 px-[16px] max-md:pt-[30px]">
              <h1 className="text-5xl font-extrabold drop-shadow-lg">
                High-Security Number Plates
              </h1>
              <p className="text-lg text-gray-200 mt-4 mb-6">
                Secure your ride with government-approved number plates,
                ensuring legal compliance and RFID protection for added safety.
                keeping your vehicle safe and road-legal.
              </p>

              <Link
                to="/firststep"
                className=" px-6 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-lg  
      hover:bg-gray-200 transition"
              >
                Order Now
              </Link>
            </div>

            <div className="md:w-6/12 px-[16px]">
              <img
                src={Nmberplate}
                alt="High-Security Number Plate"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-100 py-16 ">
        <div className="max-w-[1140px] mx-auto px-[16px]">
          <h2 className="text-4xl font-bold text-blue-700 text-center drop-shadow-lg">
            Why Choose Us?
          </h2>
          <p className="text-lg text-gray-700 text-center mt-4 max-w-2xl mx-auto">
            We provide{" "}
            <span className="font-semibold">high-security plates</span> for
            bikes, cars, and commercial vehicles. Our plates come with{" "}
            <span className="font-semibold">
              RFID tracking, tamper-proof designs, and legal approval
            </span>
            .
          </p>

          <div className="flex flex-wrap  flex-row mx-[-16px] pt-[24px]">
            
            <div className="lg:w-4/12 sm:w-6/12  px-[12px]">
              <div className="p-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg shadow-lg transform hover:scale-105 transition duration-300 h-[100%]">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.86L12 17.77l-6.18 3.23L7 14.14l-5-4.87 6.91-1L12 2z"
                    ></path>
                  </svg>
                  Government Approved
                </h3>
                <p className="mt-2">
                  All plates comply with the latest transport regulations to
                  ensure road safety and legal standards.
                </p>
              </div>
            </div>

            
            <div className="lg:w-4/12 sm:w-6/12  px-[12px] max-sm:pt-[24px] ">
              <div className="p-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg shadow-lg transform hover:scale-105 transition duration-300 h-[100%]">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 11v2m0 4h.01m6.938-3A7.003 7.003 0 005 12a7.003 7.003 0 0013.938-1m1.062 0a9.003 9.003 0 11-18 0 9.003 9.003 0 0118 0z"
                    ></path>
                  </svg>
                  Secure & Durable
                </h3>
                <p className="mt-2">
                  Built with tamper-proof materials and RFID security features
                  to prevent fraud and unauthorized changes.
                </p>
              </div>
            </div>
            
            <div className="lg:w-4/12 sm:w-6/12  px-[12px] max-lg:pt-[24px] ">
              <div className="p-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg shadow-lg transform hover:scale-105 transition duration-300 h-[100%]">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10h11M9 21h3m-3-3h3m-3-3h3m9-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  Quick Processing
                </h3>
                <p className="mt-2">
                  Our streamlined process ensures fast plate delivery with
                  real-time tracking and support.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-700">
              <span className="font-semibold">Still thinking?</span> We ensure
              100% legal compliance and hassle-free installation.
            </p>
          </div>
        </div>
      </section>

      {/* Book Your Order Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-16  text-center">
      <div className="max-w-[1140px] px-[16px] mx-auto">
      <h2 className="text-4xl font-bold drop-shadow-lg">
          Book Your High-Security Number Plate
        </h2>
        <p className="text-lg mt-4 max-w-2xl mx-auto">
          Get a **government-approved number plate** with **quick processing**
          and **hassle-free delivery**. Book yours now!
        </p>

        {/* Book Now Button */}
        <div className="mt-8">
          <Link
            to="/firststep"
            className="bg-white text-indigo-600 font-semibold text-lg px-6 py-3 rounded-lg shadow-lg  
      hover:bg-indigo-100 hover:scale-105 transition duration-300"
          >
            Book Now
          </Link>
        </div>
      </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
