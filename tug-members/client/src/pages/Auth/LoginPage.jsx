// client/src/pages/Auth/LoginPage.jsx (โค้ดเดิมที่ใช้งานได้)

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { username, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('/api/auth/login', formData); 
      
      const { token, userId, username: userUsername } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('userId', userId); 
      localStorage.setItem('username', userUsername);

      alert(`Login Successful! Welcome, ${userUsername}.`);
      navigate('/');
      window.location.reload(); 

    } catch (err) {
      console.error('Login Error:', err.response.data);
      setError(err.response.data.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md border-t-4 border-red-500">
        <h1 className="text-3xl font-bold text-red-500 mb-6 text-center">TUG Login</h1>
        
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
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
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
          <button type="submit" className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded w-full transition duration-300">
            Sign In
          </button>
          <p className="mt-4 text-sm text-center text-gray-500">
            Don't have an account? 
            <span className="text-red-500 hover:text-red-700 cursor-pointer ml-1" onClick={() => navigate('/register')}>
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;