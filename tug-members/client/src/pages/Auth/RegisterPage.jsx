// client/src/pages/Auth/RegisterPage.jsx (โค้ดเดิมที่ใช้งานได้)

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  // เพิ่ม secret_code กลับเข้ามาใน state
  const [formData, setFormData] = useState({ username: '', password: '', secret_code: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { username, password, secret_code } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('/api/auth/register', formData); 
      
      alert('Registration successful! Please log in.');
      navigate('/login'); 

    } catch (err) {
      console.error('Registration Error:', err.response.data);
      setError(err.response.data.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md border-t-4 border-green-500">
        <h1 className="text-3xl font-bold text-green-500 mb-6 text-center">TUG Register</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={username}
              onChange={onChange}
              className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Password (Min 6 chars)</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={onChange}
              className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              minLength="6"
              required
            />
          </div>
          
          {/* เพิ่มช่อง Secret Code กลับเข้ามา */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Secret Code (รหัสสมัครใช้งาน)</label>
            <input
              type="text"
              name="secret_code"
              value={secret_code}
              onChange={onChange}
              className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          
          <button type="submit" className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded w-full transition duration-300">
            Sign Up
          </button>
          <p className="mt-4 text-sm text-center text-gray-500">
            Already have an account? 
            <span className="text-green-500 hover:text-green-700 cursor-pointer ml-1" onClick={() => navigate('/login')}>
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;