import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FirstStep = () => {
  const [registration, setRegistration] = useState('');
  const [ownerdetails, setOwnerdetails] = useState('');
  const [home, setHome] = useState('');
  const [plate, setPlate] = useState('');
  const [error, setError] = useState('');
  const [prices, setPrices] = useState('');

  const navigate = useNavigate();

  const handleSelectChange = (e) => {
    const selectedPrice = e.target.value;
    setPlate(selectedPrice);
    setPrices(selectedPrice);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!registration || !ownerdetails || !home || !plate) {
      setError('All fields are required.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:4000/api/v1/clientRoutes/VehicleDetails',
        { registration, ownerdetails, home, plate }
      );

      setRegistration('');
      setOwnerdetails('');
      setHome('');
      setPlate('');
      setError('');
      navigate('/secondstep');

      console.log(response.data);
    } catch (error) {
      console.error(error);
      setError('Failed to submit. Please try again.');
    }
  };

  return (
    <section className="py-10 min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-200">
      <div className="max-w-[600px] w-full px-6 mx-auto bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-lg shadow-lg text-white">
        <h2 className="text-2xl font-bold text-center mb-4">Personal Details</h2>

        {error && <p className="text-red-200 text-sm mb-4">{error}</p>}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              placeholder="Enter Registration No"
              value={registration}
              onChange={(e) => setRegistration(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Enter Owner Details"
              value={ownerdetails}
              onChange={(e) => setOwnerdetails(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div>
            <input type="text" placeholder='Select Place' value={home} onChange={(e) => setHome(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            {/* <label className="block text-white font-medium mb-1">Select Home:</label>
            <select
              value={home}
              onChange={(e) => setHome(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <option value="Home">Home</option>
              <option value="home">Home</option>
            </select> */}
          </div>
          <label className="block text-white font-medium mb-1">Select Vehicle Type:</label>
          <div>
            <select
              value={plate}
              onChange={handleSelectChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <option value="" disabled>Select Plate Type</option>
              <option value="498" >Two Wheeler Plate 498</option>
              <option value="698">Three Wheeler Plate 698</option>
              <option value="898">Four Wheeler Plate 898</option>
            </select>
            <h3 className="mt-4 text-lg font-semibold text-white">
              Prices: <span className="text-green-300">₹{prices || '--'}</span>
            </h3>
          </div>
          <div>
            <input
              type="submit"
              value="Next"
              className="w-full bg-white text-blue-600 font-semibold py-2 rounded-md hover:bg-blue-100 transition duration-200 cursor-pointer"
            />
          </div>
        </form>
      </div>
    </section>
  );
};

export default FirstStep;
