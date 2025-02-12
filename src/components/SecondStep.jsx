import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SecondStep = () => {                     
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('');
  const [house, setHouse] = useState('');
  const [area, setArea] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !mobile || !email || !district || !house || !area || !state || !pincode) {
      setError('All fields are required.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:4000/api/v1/clientRoutes/PersonalDetails',
        { name, mobile, email, district, house, area, state, pincode }
      );
      console.log(response.data);

      setName('');
      setMobile('');
      setEmail('');
      setDistrict('');
      setHouse('');
      setArea('');
      setState('');
      setPincode('');
      setError('');
      navigate('/threestep');      
    } catch (error) {
      console.log(error);
      setError('Failed to submit. Please try again.');
    }
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gradient-to-br from-white to-gray-200">
      <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-lg shadow-lg w-full max-w-md text-white">
        <h2 className="text-2xl font-semibold text-center mb-4">Step 2 - Personal Details</h2>

        {error && <p className="text-red-200 text-sm mb-4">{error}</p>}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <input
            type="text"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Mobile"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <input
            type="text"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="District"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <input
            type="text"
            value={house}
            onChange={(e) => setHouse(e.target.value)}
            placeholder="House"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <input
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="Area"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="State"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <input
            type="text"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            placeholder="Pincode"
            className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={() => navigate('/firststep')}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
            >
              Previous
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-white text-blue-600 font-semibold rounded-md hover:bg-blue-100 transition"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SecondStep;
