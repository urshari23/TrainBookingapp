import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../context/BookingContext';

export default function PaymentScreen() {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const numPassengers = booking.selectedSeats?.length || 1;
  const pricePerSeat = booking.selectedClass?.price || 1795;
  const totalBase = numPassengers * pricePerSeat;
  const gst = Math.round(totalBase * 0.05);
  const total = totalBase + gst;

  const paymentMethods = [
    { id: 'upi', label: 'UPI', icon: '📱', desc: 'Google Pay, PhonePe, Paytm' },
    { id: 'card', label: 'Credit/Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
    { id: 'netbanking', label: 'Net Banking', icon: '🏦', desc: 'All major banks' },
  ];

  const handlePay = () => {
    setIsProcessing(true);
    const pnr = `PNR${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
    setTimeout(() => {
      updateBooking({ pnr, totalAmount: total, paymentMethod });
      navigate('/confirmation');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-surface pb-28">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-5">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/passenger-details')} className="text-white">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-white text-lg font-semibold">Payment</h1>
        </div>
      </div>

      {/* Payment Loading Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-2xl p-8 flex flex-col items-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full mb-4"
              />
              <p className="text-lg font-semibold text-gray-900 mb-1">Processing Payment</p>
              <p className="text-sm text-gray-500">Please do not close this page</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-6 py-4 space-y-4">
        {/* Trip Summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 shadow-sm"
        >
          <p className="text-sm font-semibold text-gray-900 mb-3">Trip Summary</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Train</span>
              <span className="text-gray-900 font-medium">{booking.selectedTrain?.name || 'Rajdhani Express'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Route</span>
              <span className="text-gray-900 font-medium">{booking.from || 'New Delhi'} → {booking.to || 'Mumbai'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Class</span>
              <span className="text-gray-900 font-medium">{booking.selectedClass?.name || 'Third AC'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Passengers</span>
              <span className="text-gray-900 font-medium">{numPassengers}</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
            <span className="text-sm font-bold text-gray-900">Total Amount</span>
            <span className="text-lg font-bold text-primary">₹{total.toLocaleString()}</span>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-4 shadow-sm"
        >
          <p className="text-sm font-semibold text-gray-900 mb-3">Payment Method</p>
          <div className="space-y-2">
            {paymentMethods.map((method) => (
              <motion.button
                key={method.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPaymentMethod(method.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
                  paymentMethod === method.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl">{method.icon}</span>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-gray-900">{method.label}</p>
                  <p className="text-xs text-gray-500">{method.desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === method.id ? 'border-primary' : 'border-gray-300'
                }`}>
                  {paymentMethod === method.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-3 h-3 bg-primary rounded-full"
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* UPI Details */}
        {paymentMethod === 'upi' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-white rounded-xl p-4 shadow-sm"
          >
            <label className="text-xs font-medium text-gray-500 mb-1 block">UPI ID</label>
            <input
              type="text"
              placeholder="yourname@upi"
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </motion.div>
        )}

        {paymentMethod === 'card' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-white rounded-xl p-4 shadow-sm space-y-3"
          >
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Expiry</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">CVV</label>
                <input
                  type="password"
                  placeholder="***"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handlePay}
          disabled={isProcessing}
          className="w-full py-4 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/30 disabled:opacity-50"
        >
          Pay ₹{total.toLocaleString()}
        </motion.button>
      </div>
    </div>
  );
}
