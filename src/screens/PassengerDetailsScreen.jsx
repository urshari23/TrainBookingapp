import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../context/BookingContext';

export default function PassengerDetailsScreen() {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();
  const numPassengers = booking.selectedSeats?.length || 1;

  const [passengers, setPassengers] = useState(
    Array.from({ length: numPassengers }, (_, i) => ({
      name: '',
      age: '',
      gender: 'Male',
      berth: 'No Preference',
      nationality: 'Indian',
      meal: 'No Meal',
    }))
  );

  const [contact, setContact] = useState({ email: '', phone: '' });
  const [expandedPassenger, setExpandedPassenger] = useState(0);
  const [travelInsurance, setTravelInsurance] = useState(false);

  const updatePassenger = (index, field, value) => {
    setPassengers(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleProceed = () => {
    updateBooking({
      passengerDetails: passengers,
      contactDetails: contact,
    });
    navigate('/payment');
  };

  const pricePerSeat = booking.selectedClass?.price || 1795;
  const totalBase = numPassengers * pricePerSeat;
  const gst = Math.round(totalBase * 0.05);
  const insurance = travelInsurance ? numPassengers * 35 : 0;
  const total = totalBase + gst + insurance;

  return (
    <div className="min-h-screen bg-surface pb-28">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-5">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/seats')} className="text-white">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-white text-lg font-semibold">Passenger Details</h1>
        </div>
      </div>

      <div className="px-6 py-4 space-y-4">
        {/* Trip Summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900">{booking.selectedTrain?.name || 'Rajdhani Express'}</p>
              <p className="text-xs text-gray-500">
                {booking.from || 'New Delhi'} → {booking.to || 'Mumbai Central'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-primary">{booking.selectedClass?.name || 'Third AC'}</p>
              <p className="text-xs text-gray-500">{numPassengers} passenger(s)</p>
            </div>
          </div>
        </motion.div>

        {/* Passenger Cards */}
        {passengers.map((passenger, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <button
              onClick={() => setExpandedPassenger(expandedPassenger === i ? -1 : i)}
              className="w-full p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{i + 1}</span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">
                    {passenger.name || `Passenger ${i + 1}`}
                  </p>
                  <p className="text-xs text-gray-500">
                    Seat: {booking.selectedSeats?.[i]?.label || `${i + 1}A`}
                  </p>
                </div>
              </div>
              <motion.div animate={{ rotate: expandedPassenger === i ? 180 : 0 }}>
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedPassenger === i && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">Full Name</label>
                      <input
                        type="text"
                        value={passenger.name}
                        onChange={(e) => updatePassenger(i, 'name', e.target.value)}
                        placeholder="Enter full name"
                        className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">Age</label>
                        <input
                          type="number"
                          value={passenger.age}
                          onChange={(e) => updatePassenger(i, 'age', e.target.value)}
                          placeholder="Age"
                          className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">Gender</label>
                        <select
                          value={passenger.gender}
                          onChange={(e) => updatePassenger(i, 'gender', e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none appearance-none"
                        >
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">Berth Preference</label>
                      <div className="flex gap-2">
                        {['Lower', 'Middle', 'Upper', 'No Preference'].map(berth => (
                          <button
                            key={berth}
                            onClick={() => updatePassenger(i, 'berth', berth)}
                            className={`flex-1 py-2 px-2 rounded-lg text-xs font-medium transition-all ${
                              passenger.berth === berth
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {berth}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">Nationality</label>
                        <select
                          value={passenger.nationality}
                          onChange={(e) => updatePassenger(i, 'nationality', e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none appearance-none"
                        >
                          <option>Indian</option>
                          <option>Foreign</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">Meal Preference</label>
                        <select
                          value={passenger.meal}
                          onChange={(e) => updatePassenger(i, 'meal', e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none appearance-none"
                        >
                          <option>No Meal</option>
                          <option>Veg</option>
                          <option>Non-Veg</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}

        {/* Contact Details */}
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
          <p className="text-sm font-semibold text-gray-900">Contact Details</p>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Email</label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              placeholder="email@example.com"
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Phone</label>
            <input
              type="tel"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              placeholder="Enter phone number"
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Booking Options */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-gray-900 mb-3">Booking Options</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-700">Travel Insurance</p>
              <p className="text-xs text-gray-500">₹35 per passenger</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setTravelInsurance(!travelInsurance)}
              className={`w-12 h-6 rounded-full transition-colors ${travelInsurance ? 'bg-primary' : 'bg-gray-300'}`}
            >
              <motion.div
                animate={{ x: travelInsurance ? 24 : 2 }}
                className="w-5 h-5 bg-white rounded-full shadow"
              />
            </motion.button>
          </div>
        </div>

        {/* Fare Summary */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-gray-900 mb-3">Fare Summary</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Base Fare ({numPassengers} × ₹{pricePerSeat})</span>
              <span className="text-gray-900 font-medium">₹{totalBase.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">GST (5%)</span>
              <span className="text-gray-900 font-medium">₹{gst}</span>
            </div>
            {travelInsurance && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Travel Insurance</span>
                <span className="text-gray-900 font-medium">₹{insurance}</span>
              </div>
            )}
            <div className="border-t border-gray-100 pt-2 flex justify-between">
              <span className="text-sm font-bold text-gray-900">Total</span>
              <span className="text-sm font-bold text-primary">₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleProceed}
          className="w-full py-4 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/30"
        >
          Proceed to Payment
        </motion.button>
      </div>
    </div>
  );
}
