// client/src/pages/HomePage.jsx (โค้ดเดิมที่ใช้งานได้)

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');

  const fetchEvents = useCallback(async () => {
    try {
      const res = await axios.get('/api/events');
      setEvents(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch events.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleRegistration = async (eventId, action) => {
    if (!token) {
      alert('Please log in to register for an event.');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      };

      const endpoint = `/api/events/${eventId}/${action}`;
      const res = await axios.patch(endpoint, {}, config);
      
      // Update the event list with the new data from the response
      setEvents(prevEvents => 
        prevEvents.map(event => event._id === eventId ? res.data.event : event)
      );
      
      alert(`${action === 'register' ? 'Registered' : 'Unregistered'} successfully!`);

    } catch (err) {
      console.error(err.response ? err.response.data : err.message);
      alert(`Error: ${err.response?.data?.message || 'Failed to process registration.'}`);
    }
  };
  
  const isRegistered = (event) => {
    if (!userId) return false;
    return event.registered_players.includes(userId);
  };

  if (loading) return <p className="text-center mt-10 text-xl">Loading events...</p>;
  if (error) return <p className="text-center mt-10 text-xl text-red-500">{error}</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-red-600">Upcoming Events</h1>
      
      {events.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No upcoming events found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
             <div key={event._id} className="bg-white p-6 rounded-lg shadow-xl flex flex-col justify-between">
                 <div>
                    <h2 className="text-xl font-semibold mb-2 text-gray-800">{event.location}</h2>
                    <p className="text-sm text-gray-500">Date: {new Date(event.date_time).toLocaleDateString()}</p>
                    <p className="text-sm text-gray-500 mb-4">Time: {new Date(event.date_time).toLocaleTimeString()}</p>
                    <p className="text-lg font-medium text-gray-700">
                        Slots: <span className="text-blue-500">{event.registered_players.length}/{event.max_players}</span>
                    </p>
                 </div>
                 
                 {token ? (
                    isRegistered(event) ? (
                      <button
                        onClick={() => handleRegistration(event._id, 'unregister')}
                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded mt-4"
                      >
                        Unregister
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRegistration(event._id, 'register')}
                        disabled={event.registered_players.length >= event.max_players}
                        className={`font-bold py-2 px-4 rounded mt-4 ${
                            event.registered_players.length >= event.max_players 
                            ? 'bg-gray-400 text-gray-700 cursor-not-allowed' 
                            : 'bg-green-500 hover:bg-green-600 text-white'
                        }`}
                      >
                        {event.registered_players.length >= event.max_players ? 'Full' : 'Register Now'}
                      </button>
                    )
                 ) : (
                    <button
                        onClick={() => alert('Please log in to register.')}
                        className="bg-gray-500 text-white font-bold py-2 px-4 rounded mt-4 cursor-pointer"
                    >
                        Login to Register
                    </button>
                 )}
             </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;