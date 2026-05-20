import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [booking, setBooking] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1,
    selectedTrain: null,
    selectedClass: null,
    selectedSeats: [],
    passengerDetails: [],
    contactDetails: { email: '', phone: '' },
    paymentMethod: 'upi',
    pnr: '',
    totalAmount: 0,
  });

  const updateBooking = (updates) => {
    setBooking(prev => ({ ...prev, ...updates }));
  };

  const resetBooking = () => {
    setBooking({
      from: '',
      to: '',
      date: '',
      passengers: 1,
      selectedTrain: null,
      selectedClass: null,
      selectedSeats: [],
      passengerDetails: [],
      contactDetails: { email: '', phone: '' },
      paymentMethod: 'upi',
      pnr: '',
      totalAmount: 0,
    });
  };

  return (
    <BookingContext.Provider value={{ booking, updateBooking, resetBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);
