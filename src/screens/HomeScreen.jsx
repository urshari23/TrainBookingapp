import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HomeScreen() {
  const navigate = useNavigate();

  const quickActions = [
    { icon: '🚂', label: 'Book Train', action: () => navigate('/search') },
    { icon: '🎫', label: 'My Tickets', action: () => {} },
    { icon: '📍', label: 'PNR Status', action: () => {} },
    { icon: '🕐', label: 'Live Status', action: () => {} },
  ];

  const recentTrips = [
    { from: 'New Delhi', to: 'Mumbai', date: 'May 15, 2026', train: 'Rajdhani Exp' },
    { from: 'Bangalore', to: 'Chennai', date: 'May 10, 2026', train: 'Shatabdi Exp' },
  ];

  return (
    <div className="min-h-screen bg-surface pb-20">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-20 rounded-b-3xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-white/70 text-sm">Welcome back,</p>
            <h1 className="text-white text-xl font-bold">Rahul Kumar</h1>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.868 4.868A8.966 8.966 0 0112 3c4.97 0 9 4.03 9 9a8.966 8.966 0 01-1.868 5.532M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => navigate('/search')}
          className="bg-white rounded-2xl p-5 shadow-xl -mb-14 cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full border-2 border-primary"></div>
            <div className="flex-1">
              <p className="text-xs text-gray-400">From</p>
              <p className="text-sm font-medium text-gray-700">Select departure station</p>
            </div>
          </div>
          <div className="border-l-2 border-dashed border-gray-200 h-4 ml-1.5"></div>
          <div className="flex items-center gap-3 mt-2">
            <div className="w-3 h-3 rounded-full bg-accent"></div>
            <div className="flex-1">
              <p className="text-xs text-gray-400">To</p>
              <p className="text-sm font-medium text-gray-700">Select arrival station</p>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-500">Tap to search trains</span>
            <div className="bg-primary rounded-lg px-4 py-2">
              <span className="text-white text-sm font-medium">Search</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mt-20">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={action.action}
              className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm cursor-pointer"
            >
              <span className="text-2xl">{action.icon}</span>
              <span className="text-xs font-medium text-gray-600">{action.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Trips */}
      <div className="px-6 mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Trips</h2>
        <div className="space-y-3">
          {recentTrips.map((trip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-white rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-lg">🚂</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{trip.from} → {trip.to}</p>
                    <p className="text-xs text-gray-500">{trip.train} • {trip.date}</p>
                  </div>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Offers */}
      <div className="px-6 mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Offers & Deals</h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl p-5 border border-accent/20"
        >
          <p className="text-accent font-bold text-sm mb-1">🎉 Flat 15% Off!</p>
          <p className="text-xs text-gray-600">On first booking. Use code FIRST15</p>
        </motion.div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex items-center justify-around max-w-md mx-auto">
        <button className="flex flex-col items-center gap-1 text-primary">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
          <span className="text-xs font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400" onClick={() => navigate('/search')}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <span className="text-xs font-medium">Search</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
          <span className="text-xs font-medium">Tickets</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className="text-xs font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
}
