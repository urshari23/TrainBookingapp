import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookingProvider } from './context/BookingContext';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import TrainResultsScreen from './screens/TrainResultsScreen';
import SeatSelectionScreen from './screens/SeatSelectionScreen';
import PassengerDetailsScreen from './screens/PassengerDetailsScreen';
import PaymentScreen from './screens/PaymentScreen';
import ConfirmationScreen from './screens/ConfirmationScreen';

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="max-w-md mx-auto min-h-screen relative"
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<PageWrapper><LoginScreen /></PageWrapper>} />
        <Route path="/home" element={<PageWrapper><HomeScreen /></PageWrapper>} />
        <Route path="/search" element={<PageWrapper><SearchScreen /></PageWrapper>} />
        <Route path="/trains" element={<PageWrapper><TrainResultsScreen /></PageWrapper>} />
        <Route path="/seats" element={<PageWrapper><SeatSelectionScreen /></PageWrapper>} />
        <Route path="/passenger-details" element={<PageWrapper><PassengerDetailsScreen /></PageWrapper>} />
        <Route path="/payment" element={<PageWrapper><PaymentScreen /></PageWrapper>} />
        <Route path="/confirmation" element={<PageWrapper><ConfirmationScreen /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BookingProvider>
      <Router>
        <div className="bg-surface min-h-screen">
          <AnimatedRoutes />
        </div>
      </Router>
    </BookingProvider>
  );
}
