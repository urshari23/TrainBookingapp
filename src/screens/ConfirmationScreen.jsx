import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBooking } from '../context/BookingContext';

export default function ConfirmationScreen() {
  const navigate = useNavigate();
  const { booking, resetBooking } = useBooking();

  const numPassengers = booking.selectedSeats?.length || 1;
  const total = booking.totalAmount || 1885;

  const handleNewBooking = () => {
    resetBooking();
    navigate('/search');
  };

  const handleGoHome = () => {
    resetBooking();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-surface pb-8">
      {/* Success Animation */}
      <div className="bg-primary px-6 pt-16 pb-12 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <motion.svg
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="w-10 h-10 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </motion.svg>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-white text-2xl font-bold mb-2"
        >
          Booking Confirmed!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-white/70 text-sm"
        >
          Your ticket has been booked successfully
        </motion.p>
      </div>

      <div className="px-6 -mt-6 space-y-4">
        {/* PNR Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-5 shadow-lg"
        >
          <div className="text-center mb-4">
            <p className="text-xs text-gray-500 uppercase tracking-wider">PNR Number</p>
            <p className="text-2xl font-bold text-primary tracking-wider mt-1">{booking.pnr || 'PNR8X4K2M9N'}</p>
          </div>

          <div className="border-t border-dashed border-gray-200 pt-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-lg font-bold text-gray-900">{booking.selectedTrain?.departure || '16:55'}</p>
                <p className="text-xs text-gray-500">{booking.from || 'New Delhi'}</p>
              </div>
              <div className="flex-1 mx-4 flex flex-col items-center">
                <p className="text-xs text-gray-400">{booking.selectedTrain?.duration || '15h 40m'}</p>
                <div className="w-full flex items-center mt-1">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <div className="flex-1 h-0.5 bg-gray-200 mx-1"></div>
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">{booking.selectedTrain?.arrival || '08:35'}</p>
                <p className="text-xs text-gray-500">{booking.to || 'Mumbai Central'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Train</p>
                <p className="text-sm font-semibold text-gray-900">{booking.selectedTrain?.name || 'Rajdhani Express'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Class</p>
                <p className="text-sm font-semibold text-gray-900">{booking.selectedClass?.name || 'Third AC'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Date</p>
                <p className="text-sm font-semibold text-gray-900">{booking.date || '25 May 2026'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">Status</p>
                <p className="text-sm font-semibold text-success">Confirmed</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Passenger List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <p className="text-sm font-semibold text-gray-900 mb-3">Passengers</p>
          <div className="space-y-3">
            {(booking.passengerDetails?.length > 0 ? booking.passengerDetails : [{ name: 'Rahul Kumar', age: '28', gender: 'Male' }]).map((p, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{p.name || `Passenger ${i + 1}`}</p>
                    <p className="text-xs text-gray-500">{p.age || '28'} yrs, {p.gender || 'Male'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    Seat {booking.selectedSeats?.[i]?.label || `${i + 1}A`}
                  </p>
                  <p className="text-xs text-success">CNF</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Fare Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-2xl p-5 shadow-sm"
        >
          <p className="text-sm font-semibold text-gray-900 mb-3">Fare Summary</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Ticket Fare</span>
              <span className="text-gray-900">₹{(total * 0.95).toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">GST</span>
              <span className="text-gray-900">₹{(total * 0.05).toFixed(0)}</span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex justify-between">
              <span className="text-sm font-bold text-gray-900">Total Paid</span>
              <span className="text-sm font-bold text-primary">₹{total.toLocaleString()}</span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="space-y-3 pt-2"
        >
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleGoHome}
            className="w-full py-4 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/30"
          >
            View My Trips
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleNewBooking}
            className="w-full py-4 bg-white text-primary font-semibold rounded-xl border-2 border-primary"
          >
            Book Another Ticket
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleGoHome}
            className="w-full py-3 text-gray-500 font-medium text-sm"
          >
            Go to Home
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
