export const stations = [
  'New Delhi', 'Mumbai Central', 'Chennai Central', 'Kolkata', 'Bangalore City',
  'Hyderabad', 'Ahmedabad', 'Pune', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur',
  'Patna', 'Bhopal', 'Varanasi', 'Agra', 'Chandigarh', 'Coimbatore', 'Kochi'
];

export const trains = [
  {
    id: 1,
    name: 'Rajdhani Express',
    number: '12301',
    from: 'New Delhi',
    to: 'Mumbai Central',
    departure: '16:55',
    arrival: '08:35',
    duration: '15h 40m',
    days: ['Mon', 'Wed', 'Fri', 'Sun'],
    classes: [
      { type: '1A', name: 'First AC', price: 4245, available: 12 },
      { type: '2A', name: 'Second AC', price: 2520, available: 45 },
      { type: '3A', name: 'Third AC', price: 1795, available: 0 },
      { type: 'SL', name: 'Sleeper', price: 680, available: 120 },
    ]
  },
  {
    id: 2,
    name: 'Shatabdi Express',
    number: '12002',
    from: 'New Delhi',
    to: 'Mumbai Central',
    departure: '06:00',
    arrival: '14:10',
    duration: '8h 10m',
    days: ['Daily'],
    classes: [
      { type: 'CC', name: 'Chair Car', price: 1125, available: 65 },
      { type: 'EC', name: 'Exec. Chair Car', price: 2155, available: 18 },
    ]
  },
  {
    id: 3,
    name: 'Duronto Express',
    number: '12263',
    from: 'New Delhi',
    to: 'Mumbai Central',
    departure: '23:00',
    arrival: '16:20',
    duration: '17h 20m',
    days: ['Tue', 'Thu', 'Sat'],
    classes: [
      { type: '1A', name: 'First AC', price: 3890, available: 8 },
      { type: '2A', name: 'Second AC', price: 2310, available: 32 },
      { type: '3A', name: 'Third AC', price: 1650, available: 78 },
      { type: 'SL', name: 'Sleeper', price: 590, available: 0 },
    ]
  },
  {
    id: 4,
    name: 'Garib Rath Express',
    number: '12909',
    from: 'New Delhi',
    to: 'Mumbai Central',
    departure: '17:55',
    arrival: '11:50',
    duration: '17h 55m',
    days: ['Mon', 'Thu', 'Sat'],
    classes: [
      { type: '3A', name: 'Third AC', price: 1150, available: 95 },
      { type: 'SL', name: 'Sleeper', price: 450, available: 200 },
    ]
  },
];

export const generateSeats = (rows = 12, seatsPerRow = 6) => {
  const seats = [];
  const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
  for (let r = 1; r <= rows; r++) {
    for (let s = 0; s < seatsPerRow; s++) {
      seats.push({
        id: `${r}${labels[s]}`,
        row: r,
        col: s,
        label: `${r}${labels[s]}`,
        status: Math.random() > 0.3 ? 'available' : 'unavailable',
      });
    }
  }
  return seats;
};
