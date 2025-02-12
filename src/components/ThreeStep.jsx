import React, { useEffect, useState } from 'react';
import QrCode from '../assets/images/qrcode.jpeg';
import axios from 'axios';

const ThreeStep = () => {
  const [email, setEmail] = useState('');
  const [price, setPrice] = useState('');
  const [prices, setPrices] = useState([]);

  useEffect(() => {
    const pricesFetch = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/v1/clientRoutes/Getpersonal');
        setPrices(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    pricesFetch();
  }, []);

  const handleCopy = () => {
    navigator.clipboard
      .writeText('indiahsrp60@oksbi')
      .then(() => alert('UPI ID copied to clipboard!'))
      .catch((err) => console.error('Failed to copy: ', err));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:4000/api/v1/clientRoutes/paydetails', {
        email,
        price,
      });
      console.log(response.data);
      setEmail('');
      setPrice('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 py-6">
      <div className="max-w-[1140px] mx-auto px-[16px]">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg">
          <marquee direction="left" scrollAmount="8" className="text-red-500 font-semibold text-lg mb-4">
            Order should be delivered within seven to eight working days!
          </marquee>
          <h3 className="text-center text-3xl font-bold text-gray-800 mb-6">Payment Details</h3>
          <div className="flex flex-col  justify-between items-center bg-gray-100 p-6 rounded-xl shadow-md">
            <div className="text-center">
              <img src={QrCode} alt="UPI QR" className="w-72 rounded-lg shadow-md" />
              <p className="mt-3 text-lg font-semibold text-gray-700">
                <strong>UPI ID:</strong> <span className="text-blue-500">indiahsrp60@oksbi</span>
              </p>
              <button
                type="button"
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all shadow-md"
                onClick={handleCopy}
              >
                Copy UPI ID
              </button>
            </div>
            <div className="flex flex-col space-y-3 w-full mt-4 md:mt-0">
              <label className="font-medium text-gray-700">Upload Payment Screenshot:</label>
              <input
                type="file"
                accept="image/*"
                className="border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 bg-white shadow-md"
              />
            </div>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="font-medium text-gray-700">Enter Email for Confirmation:</label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 shadow-md"
              />
            </div>
            <div>
              <label className="font-medium text-gray-700">Enter Price:</label>
              <input
                type="number"
                placeholder="Enter Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 shadow-md"
              />
            </div>
            {/* <div>
              <h4 className="text-lg font-semibold text-gray-800">Prices List:</h4>
              {prices.length > 0 ? (
                <ul className="list-disc ml-4 text-gray-700">
                  {prices.map((item) => (
                    <li key={item._id}>{item.plate ? item.plate : 'No plate data'}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">Loading or No Data Available</p>
              )}
            </div> */}
            <button
              type="submit"
              className="w-full px-4 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white text-lg font-semibold rounded-md hover:opacity-90 transition-all shadow-md"
            >
              Confirm Payment
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ThreeStep;
