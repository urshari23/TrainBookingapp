import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { trains } from '../data/mockData';

function TrainCard({ train, isExpanded, onToggle, onSelectClass }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm overflow-hidden"
    >
      {/* Card Header - Summary */}
      <motion.div
        layout="position"
        onClick={onToggle}
        className="p-4 cursor-pointer active:bg-gray-50 transition-colors"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-semibold text-gray-900 text-sm">{train.name}</p>
            <p className="text-xs text-gray-500">#{train.number} • {train.days.join(', ')}</p>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">{train.departure}</p>
            <p className="text-xs text-gray-500">{train.from}</p>
          </div>
          <div className="flex-1 mx-4 flex flex-col items-center">
            <p className="text-xs text-gray-400 mb-1">{train.duration}</p>
            <div className="w-full flex items-center">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div className="flex-1 h-0.5 bg-gray-200 mx-1 relative">
                <div className="absolute inset-0 bg-primary/40 rounded"></div>
              </div>
              <div className="w-2 h-2 rounded-full bg-accent"></div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">{train.arrival}</p>
            <p className="text-xs text-gray-500">{train.to}</p>
          </div>
        </div>
      </motion.div>

      {/* Expanded Section - Class Options */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Select Class</p>
              <div className="space-y-2">
                {train.classes.map((cls, i) => (
                  <motion.div
                    key={cls.type}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => cls.available > 0 && onSelectClass(train, cls)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                      cls.available > 0
                        ? 'border-gray-200 cursor-pointer hover:border-primary/30 hover:bg-primary/5 active:scale-[0.98]'
                        : 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                        cls.available > 0 ? 'bg-primary/10 text-primary' : 'bg-gray-200 text-gray-400'
                      }`}>
                        {cls.type}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{cls.name}</p>
                        <p className={`text-xs ${cls.available > 0 ? 'text-green-600' : 'text-red-500'}`}>
                          {cls.available > 0 ? `${cls.available} Available` : 'Not Available'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-900">₹{cls.price}</p>
                      {cls.available > 0 && (
                        <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TrainResultsScreen() {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();
  const [expandedId, setExpandedId] = useState(null);

  const handleSelectClass = (train, cls) => {
    updateBooking({ selectedTrain: train, selectedClass: cls });
    navigate('/seats');
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-5">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate('/search')} className="text-white">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-semibold">Available Trains</h1>
            <p className="text-white/70 text-xs">{booking.from || 'New Delhi'} → {booking.to || 'Mumbai Central'} • {booking.date || 'May 25'}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-3 flex gap-2 overflow-x-auto">
        {['All', 'AC', 'Sleeper', 'Departure ↑', 'Price ↑'].map((filter, i) => (
          <button
            key={i}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
              i === 0 ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="px-6 pb-6 space-y-3">
        <p className="text-xs text-gray-500 mb-2">{trains.length} trains found</p>
        {trains.map((train) => (
          <TrainCard
            key={train.id}
            train={train}
            isExpanded={expandedId === train.id}
            onToggle={() => setExpandedId(expandedId === train.id ? null : train.id)}
            onSelectClass={handleSelectClass}
          />
        ))}
      </div>
    </div>
  );
}
