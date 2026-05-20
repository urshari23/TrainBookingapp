import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { generateSeats } from '../data/mockData';

export default function SeatSelectionScreen() {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const maxSeats = booking.passengers || 1;

  const seats = useMemo(() => generateSeats(12, 6), []);

  const toggleSeat = (seat) => {
    if (seat.status === 'unavailable') return;
    setSelectedSeats(prev => {
      if (prev.find(s => s.id === seat.id)) {
        return prev.filter(s => s.id !== seat.id);
      }
      if (prev.length >= maxSeats) {
        return [...prev.slice(1), seat];
      }
      return [...prev, seat];
    });
  };

  const pricePerSeat = booking.selectedClass?.price || 1795;
  const totalPrice = selectedSeats.length * pricePerSeat;

  const handleProceed = () => {
    updateBooking({ selectedSeats, totalAmount: totalPrice });
    navigate('/passenger-details');
  };

  const getSeatColor = (seat) => {
    if (selectedSeats.find(s => s.id === seat.id)) return 'bg-primary text-white shadow-md shadow-primary/30';
    if (seat.status === 'unavailable') return 'bg-gray-200 text-gray-400 cursor-not-allowed';
    return 'bg-green-50 text-green-700 border border-green-200 cursor-pointer hover:bg-green-100';
  };

  return (
    <div className="min-h-screen bg-surface pb-28">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-5">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => navigate('/trains')} className="text-white">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-semibold">Choose Seats</h1>
            <p className="text-white/70 text-xs">
              {booking.selectedTrain?.name || 'Rajdhani Express'} • {booking.selectedClass?.name || 'Third AC'}
            </p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="px-6 py-4 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-50 border border-green-200"></div>
          <span className="text-xs text-gray-600">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary"></div>
          <span className="text-xs text-gray-600">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-200"></div>
          <span className="text-xs text-gray-600">Unavailable</span>
        </div>
      </div>

      {/* Seat Grid */}
      <div className="px-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          {/* Column labels */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            <div className="text-center text-xs text-gray-400 font-medium">A</div>
            <div className="text-center text-xs text-gray-400 font-medium">B</div>
            <div className="text-center text-xs text-gray-400 font-medium">C</div>
            <div></div>
            <div className="text-center text-xs text-gray-400 font-medium">D</div>
            <div className="text-center text-xs text-gray-400 font-medium">E</div>
            <div className="text-center text-xs text-gray-400 font-medium">F</div>
          </div>

          {/* Seat rows */}
          {Array.from({ length: 12 }, (_, rowIdx) => {
            const rowSeats = seats.filter(s => s.row === rowIdx + 1);
            return (
              <div key={rowIdx} className="grid grid-cols-7 gap-1 mb-1.5">
                {rowSeats.slice(0, 3).map(seat => (
                  <motion.button
                    key={seat.id}
                    whileTap={{ scale: seat.status === 'available' ? 0.85 : 1 }}
                    onClick={() => toggleSeat(seat)}
                    className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all ${getSeatColor(seat)}`}
                  >
                    {seat.label}
                  </motion.button>
                ))}
                <div className="flex items-center justify-center">
                  <span className="text-xs text-gray-300">{rowIdx + 1}</span>
                </div>
                {rowSeats.slice(3, 6).map(seat => (
                  <motion.button
                    key={seat.id}
                    whileTap={{ scale: seat.status === 'available' ? 0.85 : 1 }}
                    onClick={() => toggleSeat(seat)}
                    className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all ${getSeatColor(seat)}`}
                  >
                    {seat.label}
                  </motion.button>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">{selectedSeats.length} of {maxSeats} seats selected</p>
            <p className="text-xl font-bold text-gray-900">₹{totalPrice.toLocaleString()}</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleProceed}
            disabled={selectedSeats.length === 0}
            className={`px-6 py-3.5 rounded-xl font-semibold text-sm transition-all ${
              selectedSeats.length > 0
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Passenger Details →
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
