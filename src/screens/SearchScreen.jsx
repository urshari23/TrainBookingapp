import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { stations } from '../data/mockData';

export default function SearchScreen() {
  const navigate = useNavigate();
  const { updateBooking } = useBooking();
  const [from, setFrom] = useState('New Delhi');
  const [to, setTo] = useState('Mumbai Central');
  const [date, setDate] = useState('2026-05-25');
  const [passengers, setPassengers] = useState(1);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  const handleSearch = () => {
    updateBooking({ from, to, date, passengers });
    navigate('/trains');
  };

  const swapStations = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/home')} className="text-white">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-white text-lg font-semibold">Search Trains</h1>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-6 -mt-2"
      >
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          {/* From Station */}
          <div className="relative mb-2">
            <label className="text-xs font-medium text-gray-500 mb-1 block">From</label>
            <div className="relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-primary"></div>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="w-full pl-6 pr-4 py-3 border-b border-gray-100 text-gray-900 font-medium focus:outline-none bg-transparent appearance-none cursor-pointer"
              >
                {stations.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-end -my-2 relative z-10">
            <motion.button
              whileTap={{ rotate: 180, scale: 0.9 }}
              onClick={swapStations}
              className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </motion.button>
          </div>

          {/* To Station */}
          <div className="relative mb-6">
            <label className="text-xs font-medium text-gray-500 mb-1 block">To</label>
            <div className="relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent"></div>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full pl-6 pr-4 py-3 border-b border-gray-100 text-gray-900 font-medium focus:outline-none bg-transparent appearance-none cursor-pointer"
              >
                {stations.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Date */}
          <div className="mb-6">
            <label className="text-xs font-medium text-gray-500 mb-1 block">Travel Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full py-3 px-4 bg-gray-50 rounded-xl border border-gray-200 text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Passengers */}
          <div className="mb-6">
            <label className="text-xs font-medium text-gray-500 mb-2 block">Passengers</label>
            <div className="flex items-center gap-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setPassengers(Math.max(1, passengers - 1))}
                className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-700 font-bold"
              >
                −
              </motion.button>
              <span className="text-xl font-bold text-gray-900 w-8 text-center">{passengers}</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setPassengers(Math.min(6, passengers + 1))}
                className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold"
              >
                +
              </motion.button>
            </div>
          </div>

          {/* Search Button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleSearch}
            className="w-full py-4 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/30"
          >
            Search Trains
          </motion.button>
        </div>
      </motion.div>

      {/* Popular Routes */}
      <div className="px-6 mt-8">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Popular Routes</h3>
        <div className="flex flex-wrap gap-2">
          {['Delhi → Mumbai', 'Delhi → Kolkata', 'Mumbai → Bangalore', 'Chennai → Hyderabad'].map((route, i) => (
            <motion.div
              key={i}
              whileTap={{ scale: 0.95 }}
              className="px-3 py-2 bg-white rounded-lg border border-gray-200 text-xs font-medium text-gray-600 cursor-pointer"
            >
              {route}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
