export const TRIP_QUERY_KEY = 'stp-last-query';
export const RECOMMENDATION_KEY = 'stp-last-recommendations';
export const SAVED_TRIPS_KEY = 'stp-saved-trips';
export const FAVORITES_KEY = 'stp-favorites';

export const defaultTripQuery = {
  budget: 50000,
  fromDate: new Date().toISOString().slice(0, 10),
  toDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  travelers: 2,
  travelStyle: 'Standard',
  destinationType: 'Asia'
};

export const emptyTripQuery = {
  budget: '',
  fromDate: '',
  toDate: '',
  travelers: '',
  travelStyle: '',
  destinationType: ''
};

export const styleMultipliers = {
  Budget: {
    accommodation: 0.72,
    food: 0.78,
    localTransport: 0.85,
    activities: 0.78,
    miscellaneous: 0.8,
    buffer: 0.08
  },
  Standard: {
    accommodation: 1,
    food: 1,
    localTransport: 1,
    activities: 1,
    miscellaneous: 1,
    buffer: 0.1
  },
  Luxury: {
    accommodation: 2.15,
    food: 1.65,
    localTransport: 1.45,
    activities: 1.55,
    miscellaneous: 1.5,
    buffer: 0.14
  }
};

export const destinations = [
  {
    slug: 'goa',
    city: 'Goa',
    country: 'India',
    description: 'A coastal India pick for low to mid budgets, with beach time, simple food, and flexible local transport. It works best when travelers want a relaxed trip without expensive long-haul logistics.',
    capital: 'New Delhi',
    region: 'Domestic',
    currency: 'INR',
    language: 'Hindi, Konkani, English',
    population: '1.6M',
    timeZone: 'Asia/Kolkata',
    coordinates: { lat: 15.2993, lon: 74.124 },
    weather: '30 C',
    weatherScore: 84,
    bestSeason: 'November-February',
    cost: { accommodation: 2200, food: 950, localTransport: 600, activities: 900, miscellaneous: 550 },
    arrivalAllowance: 4500,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Baga Beach', distance: '8 km', rating: 4.5, entryFee: 0, visitTime: '2-3 hours', area: 'North Goa', category: 'beach' },
      { name: 'Fort Aguada', distance: '12 km', rating: 4.4, entryFee: 50, visitTime: '1.5 hours', area: 'North Goa', category: 'culture' },
      { name: 'Fontainhas (Latin Quarter)', distance: '10 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Panjim', category: 'culture' },
      { name: 'Dudhsagar Waterfall', distance: '60 km', rating: 4.6, entryFee: 400, visitTime: '6 hours', area: 'Eastern Goa', category: 'outdoor' },
      { name: 'Basilica of Bom Jesus', distance: '10 km', rating: 4.7, entryFee: 0, visitTime: '1.5 hours', area: 'Old Goa', category: 'culture' },
      { name: 'Se Cathedral', distance: '10 km', rating: 4.6, entryFee: 0, visitTime: '1.5 hours', area: 'Old Goa', category: 'culture' },
      { name: 'Calangute Beach', distance: '12 km', rating: 4.4, entryFee: 0, visitTime: '3 hours', area: 'North Goa', category: 'beach' },
      { name: 'Spice Plantation Tour', distance: '30 km', rating: 4.5, entryFee: 800, visitTime: '3 hours', area: 'Eastern Goa', category: 'outdoor' },
      { name: 'Panjim Market (Marg)', distance: '0 km', rating: 4.3, entryFee: 0, visitTime: '2 hours', area: 'Panjim', category: 'shopping' },
      { name: 'Anjuna Beach Flea Market', distance: '18 km', rating: 4.4, entryFee: 0, visitTime: '2-3 hours', area: 'North Goa', category: 'shopping' },
      { name: 'Church of St. Cajetan', distance: '10 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Old Goa', category: 'culture' },
      { name: 'Morjim Beach', distance: '35 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'North Goa', category: 'beach' }
    ],
    itinerarySeeds: ['Beach arrival walk', 'Fort Aguada', 'Old Goa churches', 'Spice plantation', 'Dudhsagar day trip', 'Local market', 'Sunset cruise'],
    why: ['Fits Indian short trips', 'Affordable food and stays', 'Good weather window', 'Easy attractions']
  },
  {
    slug: 'jaipur',
    city: 'Jaipur',
    country: 'India',
    description: 'A strong value destination for culture-heavy domestic trips, especially when the budget is modest. Forts, markets, and food experiences are easy to combine without pushing daily costs too high.',
    capital: 'New Delhi',
    region: 'Domestic',
    currency: 'INR',
    language: 'Hindi, Rajasthani, English',
    population: '4.1M',
    timeZone: 'Asia/Kolkata',
    coordinates: { lat: 26.9124, lon: 75.7873 },
    weather: '28 C',
    weatherScore: 80,
    bestSeason: 'October-March',
    cost: { accommodation: 1800, food: 850, localTransport: 550, activities: 850, miscellaneous: 450 },
    arrivalAllowance: 3500,
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Amber Fort', distance: '11 km', rating: 4.7, entryFee: 200, visitTime: '3 hours', area: 'Amer', category: 'culture' },
      { name: 'City Palace', distance: '2 km', rating: 4.4, entryFee: 300, visitTime: '2 hours', area: 'Old City', category: 'culture' },
      { name: 'Hawa Mahal (Palace of Winds)', distance: '1 km', rating: 4.5, entryFee: 50, visitTime: '1 hour', area: 'Old City', category: 'sightseeing' },
      { name: 'Jantar Mantar Observatory', distance: '1 km', rating: 4.6, entryFee: 200, visitTime: '1.5 hours', area: 'Old City', category: 'culture' },
      { name: 'Albert Hall Museum', distance: '3 km', rating: 4.4, entryFee: 150, visitTime: '2 hours', area: 'Central', category: 'museum' },
      { name: 'Nahargarh Fort', distance: '7 km', rating: 4.5, entryFee: 100, visitTime: '1.5 hours', area: 'Amer', category: 'culture' },
      { name: 'City Market (Bapu Bazaar)', distance: '1 km', rating: 4.3, entryFee: 0, visitTime: '2 hours', area: 'Old City', category: 'shopping' },
      { name: 'Ram Niwas Garden', distance: '2 km', rating: 4.4, entryFee: 50, visitTime: '1.5 hours', area: 'Central', category: 'outdoor' },
      { name: 'Govind Dev Ji Temple', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Old City', category: 'culture' },
      { name: 'Galta Ji (Monkey Temple)', distance: '8 km', rating: 4.4, entryFee: 0, visitTime: '1.5 hours', area: 'Amer', category: 'culture' },
      { name: 'Sisodia Rani Garden & Palace', distance: '8 km', rating: 4.4, entryFee: 50, visitTime: '1.5 hours', area: 'Amer', category: 'outdoor' }
    ],
    itinerarySeeds: ['Old city walk', 'Amber Fort', 'City Palace', 'Hawa Mahal', 'Local bazaar', 'Nahargarh sunset', 'Rajasthani food trail'],
    why: ['Strong domestic value', 'Works for short duration', 'Popular destination', 'Affordable attractions']
  },
  {
    slug: 'bangkok',
    city: 'Bangkok',
    country: 'Thailand',
    description: 'A practical international choice for budget and standard travelers, with affordable food, transit, and attractions. It suits people who want a busy city plan without Europe-level trip costs.',
    capital: 'Bangkok',
    region: 'Asia',
    currency: 'THB',
    language: 'Thai, English, Chinese',
    population: '10.7M',
    timeZone: 'Asia/Bangkok',
    coordinates: { lat: 13.7563, lon: 100.5018 },
    weather: '29 C',
    weatherScore: 90,
    bestSeason: 'November-February',
    cost: { accommodation: 2600, food: 1200, localTransport: 700, activities: 1300, miscellaneous: 700 },
    arrivalAllowance: 12000,
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Grand Palace', distance: '4 km', rating: 4.5, entryFee: 1200, visitTime: '3 hours', area: 'Old City', category: 'landmark' },
      { name: 'Wat Pho', distance: '4.5 km', rating: 4.6, entryFee: 500, visitTime: '1.5 hours', area: 'Old City', category: 'culture' },
      { name: 'Chatuchak Market', distance: '9 km', rating: 4.5, entryFee: 0, visitTime: '3 hours', area: 'Central', category: 'shopping' },
      { name: 'Floating Market (Damnoen Saduak)', distance: '100 km', rating: 4.5, entryFee: 400, visitTime: '6 hours', area: 'Day Trip', category: 'day trip' },
      { name: 'Wat Saket (Golden Mount)', distance: '6 km', rating: 4.6, entryFee: 0, visitTime: '1.5 hours', area: 'Central', category: 'culture' },
      { name: 'Jim Thompson House', distance: '3 km', rating: 4.4, entryFee: 400, visitTime: '1 hour', area: 'Downtown', category: 'culture' },
      { name: 'Bangkok National Museum', distance: '2 km', rating: 4.5, entryFee: 300, visitTime: '2.5 hours', area: 'Old City', category: 'museum' },
      { name: 'Lumphini Park', distance: '5 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Downtown', category: 'outdoor' },
      { name: 'Siam Square', distance: '6 km', rating: 4.3, entryFee: 0, visitTime: '2 hours', area: 'Downtown', category: 'shopping' },
      { name: 'Asiatique The Riverfront', distance: '15 km', rating: 4.4, entryFee: 0, visitTime: '3 hours', area: 'Riverside', category: 'shopping' },
      { name: 'Reclining Buddha', distance: '4.5 km', rating: 4.7, entryFee: 400, visitTime: '1.5 hours', area: 'Old City', category: 'culture' },
      { name: 'Bangkok Sky Train (BTS) Aerial Tour', distance: '0 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Downtown', category: 'sightseeing' }
    ],
    itinerarySeeds: ['Temple of Emerald Buddha', 'Khao San Road evening', 'Tuk-tuk ride', 'Night bazaar', 'Thai massage', 'Pad Thai cooking class'],
    why: ['Fits budget', 'Good weather', 'Popular destination', 'Affordable attractions']
  },
  {
    slug: 'bali',
    city: 'Bali',
    country: 'Indonesia',
    description: 'A flexible Asia trip for couples, friends, and relaxed groups who want beaches, temples, and cafes. Costs can stay moderate if stays are chosen carefully and private transfers are limited.',
    capital: 'Jakarta',
    region: 'Asia',
    currency: 'IDR',
    language: 'Balinese, Indonesian, English',
    population: '4.4M',
    timeZone: 'Asia/Makassar',
    coordinates: { lat: -8.3405, lon: 115.092 },
    weather: '28 C',
    weatherScore: 86,
    bestSeason: 'April-October',
    cost: { accommodation: 2800, food: 1150, localTransport: 900, activities: 1450, miscellaneous: 750 },
    arrivalAllowance: 15000,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Ubud Rice Terraces', distance: '35 km', rating: 4.6, entryFee: 250, visitTime: '2 hours', area: 'Ubud', category: 'outdoor' },
      { name: 'Tanah Lot Temple', distance: '22 km', rating: 4.6, entryFee: 300, visitTime: '2 hours', area: 'Kuta', category: 'culture' },
      { name: 'Seminyak Beach', distance: '6 km', rating: 4.5, entryFee: 0, visitTime: '3 hours', area: 'Seminyak', category: 'beach' },
      { name: 'Ubud Palace', distance: '35 km', rating: 4.5, entryFee: 0, visitTime: '1.5 hours', area: 'Ubud', category: 'culture' },
      { name: 'Tegallalang Rice Paddies', distance: '37 km', rating: 4.7, entryFee: 0, visitTime: '2 hours', area: 'Ubud', category: 'outdoor' },
      { name: 'Monkey Forest Sanctuary', distance: '35 km', rating: 4.5, entryFee: 300, visitTime: '2 hours', area: 'Ubud', category: 'wildlife' },
      { name: 'Tegenungan Waterfall', distance: '40 km', rating: 4.5, entryFee: 100, visitTime: '2 hours', area: 'Ubud', category: 'outdoor' },
      { name: 'Goa Gajah (Elephant Cave)', distance: '38 km', rating: 4.4, entryFee: 300, visitTime: '1.5 hours', area: 'Ubud', category: 'culture' },
      { name: 'Bali Swing (Jungle Swing)', distance: '30 km', rating: 4.6, entryFee: 400, visitTime: '2 hours', area: 'Ubud', category: 'adventure' },
      { name: 'Kuta Beach Sunset Walk', distance: '6 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Kuta', category: 'beach' },
      { name: 'Uluwatu Temple', distance: '18 km', rating: 4.7, entryFee: 300, visitTime: '1.5 hours', area: 'Uluwatu', category: 'culture' },
      { name: 'Canggu Beach Clubs', distance: '12 km', rating: 4.3, entryFee: 0, visitTime: '3 hours', area: 'Canggu', category: 'beach' }
    ],
    itinerarySeeds: ['Ubud market exploration', 'Cooking class', 'Temple ceremony', 'Yoga session', 'Local restaurant'],
    why: ['Suitable for trip duration', 'Good weather', 'Popular destination', 'Flexible budget range']
  },
  {
    slug: 'dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    description: 'A premium short-trip destination where attraction and hotel choices change the budget quickly. It is best recommended when the traveler has enough room for paid experiences and transport.',
    capital: 'Abu Dhabi',
    region: 'Middle East',
    currency: 'AED',
    language: 'Arabic, English',
    population: '3.6M',
    timeZone: 'Asia/Dubai',
    coordinates: { lat: 25.2048, lon: 55.2708 },
    weather: '32 C',
    weatherScore: 76,
    bestSeason: 'November-March',
    cost: { accommodation: 5200, food: 2300, localTransport: 1400, activities: 3000, miscellaneous: 1500 },
    arrivalAllowance: 18000,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Burj Khalifa', distance: '2 km', rating: 4.7, entryFee: 3800, visitTime: '2 hours', area: 'Downtown', category: 'modern' },
      { name: 'Dubai Mall', distance: '2 km', rating: 4.7, entryFee: 0, visitTime: '3 hours', area: 'Downtown', category: 'shopping' },
      { name: 'Desert Safari', distance: '45 km', rating: 4.6, entryFee: 3500, visitTime: '6 hours', area: 'Arabian Desert', category: 'adventure' },
      { name: 'Dubai Marina', distance: '10 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Marina', category: 'sightseeing' },
      { name: 'Palm Jumeirah', distance: '15 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Palm Beach', category: 'sightseeing' },
      { name: 'Atlantis The Palm Hotel Tour', distance: '15 km', rating: 4.6, entryFee: 1800, visitTime: '2 hours', area: 'Palm Beach', category: 'modern' },
      { name: 'Gold Souk', distance: '8 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Old Town', category: 'shopping' },
      { name: 'Dubai Fountain Show', distance: '2 km', rating: 4.8, entryFee: 0, visitTime: '30 mins', area: 'Downtown', category: 'sightseeing' },
      { name: 'Jumeirah Beach', distance: '12 km', rating: 4.4, entryFee: 0, visitTime: '3 hours', area: 'Jumeirah', category: 'beach' },
      { name: 'Dubai Museum', distance: '8 km', rating: 4.5, entryFee: 300, visitTime: '1.5 hours', area: 'Old Town', category: 'museum' },
      { name: 'Sheikh Mohammed Centre', distance: '3 km', rating: 4.3, entryFee: 600, visitTime: '1.5 hours', area: 'Downtown', category: 'modern' }
    ],
    itinerarySeeds: ['Downtown Dubai', 'Burj Khalifa', 'Dubai Mall', 'Desert safari', 'Marina walk', 'Old Dubai souks', 'Beach club'],
    why: ['Premium experience', 'Good for families', 'Strong short itinerary', 'Clear budget planning']
  },
  {
    slug: 'istanbul',
    city: 'Istanbul',
    country: 'Turkey',
    description: 'A good value bridge between Europe and the Middle East with rich sightseeing and manageable local costs. It suits travelers who want history, markets, food, and scenic water routes.',
    capital: 'Ankara',
    region: 'Middle East',
    currency: 'TRY',
    language: 'Turkish',
    population: '15.7M',
    timeZone: 'Europe/Istanbul',
    coordinates: { lat: 41.0082, lon: 28.9784 },
    weather: '24 C',
    weatherScore: 83,
    bestSeason: 'April-June, September-November',
    cost: { accommodation: 3100, food: 1350, localTransport: 650, activities: 1150, miscellaneous: 700 },
    arrivalAllowance: 17000,
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Hagia Sophia', distance: '1 km', rating: 4.8, entryFee: 0, visitTime: '2 hours', area: 'Sultanahmet', category: 'culture' },
      { name: 'Grand Bazaar', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Bazaar Quarter', category: 'shopping' },
      { name: 'Bosphorus Cruise', distance: '3 km', rating: 4.6, entryFee: 1400, visitTime: '2 hours', area: 'Waterfront', category: 'sightseeing' },
      { name: 'Blue Mosque', distance: '1 km', rating: 4.7, entryFee: 0, visitTime: '1 hour', area: 'Sultanahmet', category: 'culture' },
      { name: 'Topkapi Palace', distance: '1 km', rating: 4.6, entryFee: 1200, visitTime: '3 hours', area: 'Sultanahmet', category: 'culture' },
      { name: 'Galata Tower', distance: '3 km', rating: 4.5, entryFee: 300, visitTime: '1 hour', area: 'Galata', category: 'sightseeing' },
      { name: 'Taksim Square', distance: '5 km', rating: 4.3, entryFee: 0, visitTime: '1.5 hours', area: 'Modern Istanbul', category: 'sightseeing' },
      { name: 'Basilica Cistern', distance: '1 km', rating: 4.7, entryFee: 800, visitTime: '1.5 hours', area: 'Sultanahmet', category: 'culture' },
      { name: 'Spice Market (Egyptian Bazaar)', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Bazaar Quarter', category: 'shopping' },
      { name: 'Chora Church', distance: '4 km', rating: 4.6, entryFee: 400, visitTime: '1.5 hours', area: 'Edirnekapi', category: 'culture' },
      { name: 'Dolmabahce Palace', distance: '5 km', rating: 4.5, entryFee: 1400, visitTime: '2.5 hours', area: 'Besiktas', category: 'culture' }
    ],
    itinerarySeeds: ['Sultanahmet walk', 'Hagia Sophia', 'Blue Mosque', 'Grand Bazaar', 'Bosphorus cruise', 'Galata evening', 'Food market'],
    why: ['Strong value for money', 'Historic sightseeing', 'Good weather', 'Flexible itinerary']
  },
  {
    slug: 'lisbon',
    city: 'Lisbon',
    country: 'Portugal',
    description: 'A comparatively gentle Europe option for standard budgets, especially for travelers who want walkable days. It balances viewpoints, food halls, trams, and day trips without the highest European costs.',
    capital: 'Lisbon',
    region: 'Europe',
    currency: 'EUR',
    language: 'Portuguese',
    population: '2.9M',
    timeZone: 'Europe/Lisbon',
    coordinates: { lat: 38.7223, lon: -9.1393 },
    weather: '23 C',
    weatherScore: 88,
    bestSeason: 'March-May, September-October',
    cost: { accommodation: 5200, food: 2200, localTransport: 900, activities: 1900, miscellaneous: 1100 },
    arrivalAllowance: 28000,
    image: 'https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Belem Tower', distance: '7 km', rating: 4.4, entryFee: 700, visitTime: '1.5 hours', area: 'Belem', category: 'culture' },
      { name: 'Alfama', distance: '2 km', rating: 4.7, entryFee: 0, visitTime: '2 hours', area: 'Alfama', category: 'culture' },
      { name: 'Sintra Day Trip', distance: '30 km', rating: 4.8, entryFee: 1800, visitTime: '6 hours', area: 'Sintra', category: 'day trip' },
      { name: 'Jeronimos Monastery', distance: '7 km', rating: 4.6, entryFee: 1200, visitTime: '1.5 hours', area: 'Belem', category: 'culture' },
      { name: 'Pasteis de Nata (Cafe)‌', distance: '8 km', rating: 4.7, entryFee: 50, visitTime: '1 hour', area: 'Belem', category: 'food' },
      { name: 'Tram 28 Historic Ride', distance: '0 km', rating: 4.5, entryFee: 300, visitTime: '1.5 hours', area: 'City Center', category: 'sightseeing' },
      { name: 'Miradouro da Senhora do Monte', distance: '3 km', rating: 4.6, entryFee: 0, visitTime: '1 hour', area: 'Graça', category: 'sightseeing' },
      { name: 'Time Out Market', distance: '1 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Ribeira', category: 'food' },
      { name: 'Tagus River Cruise', distance: '0 km', rating: 4.5, entryFee: 1500, visitTime: '2 hours', area: 'Waterfront', category: 'sightseeing' },
      { name: 'Chiado District', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Central', category: 'shopping' },
      { name: 'Monastery of Batalha', distance: '120 km', rating: 4.7, entryFee: 600, visitTime: '4 hours', area: 'Batalha', category: 'day trip' }
    ],
    itinerarySeeds: ['Alfama walk', 'Tram 28', 'Belem Tower', 'Riverside evening', 'Sintra day trip', 'Food hall', 'Miradouro sunset'],
    why: ['Good European value', 'Suitable for trip duration', 'Good weather', 'Popular destination']
  },
  {
    slug: 'paris',
    city: 'Paris',
    country: 'France',
    description: 'A high-demand European trip that needs a healthier budget for stays, food, and museums. It can be beautiful on a standard plan, but very small budgets should choose cheaper regions first.',
    capital: 'Paris',
    region: 'Europe',
    currency: 'EUR',
    language: 'French',
    population: '11.2M',
    timeZone: 'Europe/Paris',
    coordinates: { lat: 48.8566, lon: 2.3522 },
    weather: '20 C',
    weatherScore: 78,
    bestSeason: 'April-June, September-October',
    cost: { accommodation: 7600, food: 2800, localTransport: 1050, activities: 2900, miscellaneous: 1500 },
    arrivalAllowance: 32000,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Eiffel Tower', distance: '4 km', rating: 4.6, entryFee: 2600, visitTime: '2 hours', area: '7th Arr.', category: 'sightseeing' },
      { name: 'Louvre Museum', distance: '2 km', rating: 4.7, entryFee: 1900, visitTime: '4 hours', area: '1st Arr.', category: 'museum' },
      { name: 'Montmartre', distance: '5 km', rating: 4.6, entryFee: 0, visitTime: '3 hours', area: '18th Arr.', category: 'culture' },
      { name: 'Notre-Dame Cathedral', distance: '3 km', rating: 4.7, entryFee: 0, visitTime: '1.5 hours', area: '4th Arr.', category: 'culture' },
      { name: 'Versailles Palace', distance: '18 km', rating: 4.7, entryFee: 2100, visitTime: '4 hours', area: 'Versailles', category: 'day trip' },
      { name: 'Arc de Triomphe', distance: '3 km', rating: 4.6, entryFee: 1300, visitTime: '1 hour', area: '8th Arr.', category: 'sightseeing' },
      { name: 'Sacre-Coeur Basilica', distance: '5 km', rating: 4.5, entryFee: 600, visitTime: '1.5 hours', area: '18th Arr.', category: 'culture' },
      { name: 'Latin Quarter', distance: '3 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: '5th Arr.', category: 'culture' },
      { name: 'Seine River Cruise', distance: '0 km', rating: 4.5, entryFee: 1400, visitTime: '2 hours', area: 'Waterfront', category: 'sightseeing' },
      { name: 'Champs-Elysees', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: '8th Arr.', category: 'shopping' },
      { name: 'Le Marais District', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: '3rd Arr.', category: 'culture' }
    ],
    itinerarySeeds: ['Seine arrival walk', 'Eiffel Tower', 'Louvre Museum', 'Montmartre', 'Latin Quarter', 'Versailles option', 'Cafe day'],
    why: ['Popular destination', 'Rich attraction mix', 'Good for longer trips', 'Works with realistic budget']
  },
  {
    slug: 'pondicherry',
    city: 'Pondicherry',
    country: 'India',
    description: 'A low-budget coastal city break with French Quarter walks, cafes, beaches, and short local transfers. It is a good pick when users want a pleasant domestic trip on a smaller amount.',
    capital: 'New Delhi',
    region: 'Domestic',
    currency: 'INR',
    language: 'Tamil, English, French',
    population: '950K',
    timeZone: 'Asia/Kolkata',
    coordinates: { lat: 11.9416, lon: 79.8083 },
    weather: '31 C',
    weatherScore: 78,
    bestSeason: 'October-March',
    cost: { accommodation: 1300, food: 650, localTransport: 350, activities: 350, miscellaneous: 300 },
    arrivalAllowance: 2600,
    image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'French Quarter', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'French Quarter', category: 'culture' },
      { name: 'Promenade Beach', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Beach', category: 'beach' },
      { name: 'Auroville', distance: '12 km', rating: 4.3, entryFee: 0, visitTime: '3 hours', area: 'Auroville', category: 'culture' },
      { name: 'Sri Aurobindo Ashram', distance: '0.5 km', rating: 4.4, entryFee: 0, visitTime: '1.5 hours', area: 'French Quarter', category: 'culture' },
      { name: 'Serenity Beach', distance: '5 km', rating: 4.3, entryFee: 0, visitTime: '2 hours', area: 'South Beach', category: 'beach' },
      { name: 'Paradise Beach', distance: '12 km', rating: 4.3, entryFee: 100, visitTime: '2 hours', area: 'Villianur', category: 'beach' },
      { name: 'Goubert Market', distance: '1 km', rating: 4.2, entryFee: 0, visitTime: '1.5 hours', area: 'French Quarter', category: 'shopping' },
      { name: 'Church of Sacred Heart', distance: '1 km', rating: 4.3, entryFee: 0, visitTime: '30 mins', area: 'French Quarter', category: 'culture' },
      { name: 'Pondicherry Museum', distance: '1.5 km', rating: 4.2, entryFee: 200, visitTime: '1 hour', area: 'French Quarter', category: 'museum' },
      { name: 'Botanical Garden', distance: '2 km', rating: 4.3, entryFee: 0, visitTime: '1.5 hours', area: 'Central', category: 'outdoor' }
    ],
    itinerarySeeds: ['French Quarter walk', 'Promenade Beach', 'Auroville visit', 'Cafe lunch', 'Paradise Beach', 'Local market', 'Heritage street photos'],
    why: ['Great for small budgets', 'Low local transport cost', 'Short relaxed itinerary', 'Affordable food options']
  },
  {
    slug: 'rishikesh',
    city: 'Rishikesh',
    country: 'India',
    description: 'A budget-friendly nature and wellness destination with riverside stays, cafes, yoga, and adventure options. It is useful when users want a memorable trip without expensive city attractions.',
    capital: 'New Delhi',
    region: 'Domestic',
    currency: 'INR',
    language: 'Hindi, English',
    population: '320K',
    timeZone: 'Asia/Kolkata',
    coordinates: { lat: 30.0869, lon: 78.2676 },
    weather: '25 C',
    weatherScore: 82,
    bestSeason: 'September-April',
    cost: { accommodation: 1200, food: 600, localTransport: 300, activities: 700, miscellaneous: 300 },
    arrivalAllowance: 3000,
    image: 'data:image/jpeg;base64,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',
    attractions: [
      { name: 'Laxman Jhula Bridge', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Laxman Jhula', category: 'sightseeing' },
      { name: 'Ganga Aarti', distance: '3 km', rating: 4.7, entryFee: 0, visitTime: '1.5 hours', area: 'Har Ki Pauri', category: 'culture' },
      { name: 'River Rafting', distance: '8 km', rating: 4.6, entryFee: 1200, visitTime: '3 hours', area: 'Shivpuri', category: 'adventure' },
      { name: 'Beatles Ashram', distance: '5 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Tapovan', category: 'culture' },
      { name: 'Yoga Ashrams', distance: '0 km', rating: 4.6, entryFee: 300, visitTime: '1.5 hours', area: 'Laxman Jhula', category: 'wellness' },
      { name: 'Triveni Ghat', distance: '0.5 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Triveni Ghat', category: 'culture' },
      { name: 'Ram Jhula Bridge', distance: '0.5 km', rating: 4.4, entryFee: 0, visitTime: '30 mins', area: 'Ram Jhula', category: 'sightseeing' },
      { name: 'Kunjapuri Temple Trek', distance: '5 km', rating: 4.6, entryFee: 0, visitTime: '3 hours', area: 'Kunjapuri', category: 'outdoor' },
      { name: 'Riverside Cafes', distance: '0 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Various', category: 'food' },
      { name: 'Adventure Park', distance: '10 km', rating: 4.3, entryFee: 800, visitTime: '2 hours', area: 'Adventure Park', category: 'adventure' },
      { name: 'Parmarth Niketan Ashram', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '1.5 hours', area: 'Tapovan', category: 'culture' }
    ],
    itinerarySeeds: ['Riverside walk', 'Ganga Aarti', 'Yoga session', 'Cafe hopping', 'River rafting', 'Beatles Ashram', 'Waterfall trail'],
    why: ['Very budget friendly', 'Adventure can be optional', 'Good for short breaks', 'Low daily spend']
  },
  {
    slug: 'hanoi',
    city: 'Hanoi',
    country: 'Vietnam',
    description: 'One of the better international options for limited budgets, with affordable food, hostels, and compact sightseeing. It suits travelers who want culture, street food, and day trips without luxury pricing.',
    capital: 'Hanoi',
    region: 'Asia',
    currency: 'VND',
    language: 'Vietnamese',
    population: '8.5M',
    timeZone: 'Asia/Bangkok',
    coordinates: { lat: 21.0278, lon: 105.8342 },
    weather: '27 C',
    weatherScore: 84,
    bestSeason: 'October-April',
    cost: { accommodation: 1900, food: 800, localTransport: 450, activities: 800, miscellaneous: 450 },
    arrivalAllowance: 13500,
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Old Quarter', distance: '1 km', rating: 4.6, entryFee: 0, visitTime: '3 hours', area: 'Old Quarter', category: 'culture' },
      { name: 'Hoan Kiem Lake', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Central', category: 'outdoor' },
      { name: 'Ha Long Bay Day Trip', distance: '160 km', rating: 4.7, entryFee: 2500, visitTime: 'Full day', area: 'Ha Long Bay', category: 'day trip' },
      { name: 'Temple of Literature', distance: '2 km', rating: 4.5, entryFee: 500, visitTime: '1.5 hours', area: 'Ba Dinh', category: 'culture' },
      { name: 'Mausoleum of Ho Chi Minh', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '1 hour', area: 'Ba Dinh', category: 'culture' },
      { name: 'Train Street Cafe', distance: '1 km', rating: 4.6, entryFee: 0, visitTime: '1.5 hours', area: 'Old Quarter', category: 'food' },
      { name: 'Hanoi Night Market', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Old Quarter', category: 'shopping' },
      { name: 'Tran Quoc Pagoda', distance: '3 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'West Lake', category: 'culture' },
      { name: 'One Pillar Pagoda', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '30 mins', area: 'Ba Dinh', category: 'culture' },
      { name: 'Vietnam History Museum', distance: '2 km', rating: 4.4, entryFee: 400, visitTime: '2 hours', area: 'Central', category: 'museum' },
      { name: 'Sword Lake', distance: '0 km', rating: 4.4, entryFee: 0, visitTime: '1 hour', area: 'Central', category: 'outdoor' }
    ],
    itinerarySeeds: ['Old Quarter walk', 'Hoan Kiem Lake', 'Street food route', 'Temple of Literature', 'Train Street cafe', 'Ha Long Bay day trip', 'Night market'],
    why: ['Excellent budget value', 'Food costs stay low', 'Good for 4-6 days', 'Popular Asia alternative']
  },
  {
    slug: 'kuala-lumpur',
    city: 'Kuala Lumpur',
    country: 'Malaysia',
    description: 'A balanced Asia city option where hotels, food courts, and transit can fit modest budgets. It works well for travelers who want skyline sights and day trips without overspending.',
    capital: 'Kuala Lumpur',
    region: 'Asia',
    currency: 'MYR',
    language: 'Malay, English',
    population: '8.8M',
    timeZone: 'Asia/Kuala_Lumpur',
    coordinates: { lat: 3.139, lon: 101.6869 },
    weather: '30 C',
    weatherScore: 79,
    bestSeason: 'May-July, December-February',
    cost: { accommodation: 2400, food: 950, localTransport: 450, activities: 850, miscellaneous: 500 },
    arrivalAllowance: 13000,
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Petronas Twin Towers', distance: '2 km', rating: 4.7, entryFee: 1800, visitTime: '2 hours', area: 'KLCC', category: 'modern' },
      { name: 'Batu Caves', distance: '13 km', rating: 4.5, entryFee: 0, visitTime: '2.5 hours', area: 'Batu', category: 'culture' },
      { name: 'Jalan Alor Food Street', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Bukit Bintang', category: 'food' },
      { name: 'Central Market', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'City Center', category: 'shopping' },
      { name: 'KLCC Park', distance: '0 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'KLCC', category: 'outdoor' },
      { name: 'Thean Hou Temple', distance: '3 km', rating: 4.5, entryFee: 0, visitTime: '1.5 hours', area: 'Old Town', category: 'culture' },
      { name: 'Merdeka Square', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '1 hour', area: 'City Center', category: 'sightseeing' },
      { name: 'Menara Tower', distance: '4 km', rating: 4.5, entryFee: 800, visitTime: '1.5 hours', area: 'New Town', category: 'sightseeing' },
      { name: 'National Museum', distance: '2 km', rating: 4.4, entryFee: 300, visitTime: '1.5 hours', area: 'City Center', category: 'museum' },
      { name: 'Bukit Nanas Forest Reserve', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '1.5 hours', area: 'City Center', category: 'outdoor' }
    ],
    itinerarySeeds: ['Petronas Towers', 'KLCC Park', 'Batu Caves', 'Jalan Alor food street', 'Central Market', 'Merdeka Square', 'Rooftop viewpoint'],
    why: ['Good mid-budget city', 'Affordable transit', 'Food courts reduce cost', 'Useful Asia alternative']
  },
  {
    slug: 'prague',
    city: 'Prague',
    country: 'Czech Republic',
    description: 'A lower-cost Europe recommendation compared with Paris or Switzerland, especially for walkable sightseeing. It is useful when users want a Europe feel but have a standard rather than luxury budget.',
    capital: 'Prague',
    region: 'Europe',
    currency: 'CZK',
    language: 'Czech',
    population: '1.3M',
    timeZone: 'Europe/Prague',
    coordinates: { lat: 50.0755, lon: 14.4378 },
    weather: '19 C',
    weatherScore: 77,
    bestSeason: 'May-June, September',
    cost: { accommodation: 4300, food: 1700, localTransport: 650, activities: 1250, miscellaneous: 850 },
    arrivalAllowance: 27000,
    image: 'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Charles Bridge', distance: '1 km', rating: 4.8, entryFee: 0, visitTime: '1 hour', area: 'Old Town', category: 'sightseeing' },
      { name: 'Prague Castle', distance: '3 km', rating: 4.7, entryFee: 1400, visitTime: '3 hours', area: 'Hradcany', category: 'culture' },
      { name: 'Old Town Square', distance: '1 km', rating: 4.7, entryFee: 0, visitTime: '2 hours', area: 'Old Town', category: 'sightseeing' },
      { name: 'St. Vitus Cathedral', distance: '3 km', rating: 4.7, entryFee: 600, visitTime: '1.5 hours', area: 'Hradcany', category: 'culture' },
      { name: 'Jewish Quarter', distance: '1 km', rating: 4.5, entryFee: 900, visitTime: '2 hours', area: 'Old Town', category: 'culture' },
      { name: 'Petrin Tower', distance: '4 km', rating: 4.6, entryFee: 300, visitTime: '1.5 hours', area: 'Petrin', category: 'sightseeing' },
      { name: 'Vltava River Cruise', distance: '0 km', rating: 4.5, entryFee: 800, visitTime: '1.5 hours', area: 'Waterfront', category: 'sightseeing' },
      { name: 'Lesser Town (Mala Strana)', distance: '1 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Mala Strana', category: 'culture' },
      { name: 'Prague Beer Hall', distance: '1 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Old Town', category: 'food' },
      { name: 'National Theatre', distance: '2 km', rating: 4.5, entryFee: 1200, visitTime: '2 hours', area: 'New Town', category: 'culture' },
      { name: 'Municipal House', distance: '1 km', rating: 4.5, entryFee: 500, visitTime: '1 hour', area: 'Old Town', category: 'culture' }
    ],
    itinerarySeeds: ['Old Town Square', 'Charles Bridge sunrise', 'Prague Castle', 'Lesser Town walk', 'Jewish Quarter', 'Vltava river evening', 'Local beer hall'],
    why: ['Cheaper Europe option', 'Walkable sightseeing', 'Good for standard budgets', 'Attraction costs are manageable']
  },
  {
    slug: 'budapest',
    city: 'Budapest',
    country: 'Hungary',
    description: 'A value-oriented European city with thermal baths, river views, and lower daily costs than many capitals. It is a strong recommendation when users want Europe but cannot stretch to premium cities.',
    capital: 'Budapest',
    region: 'Europe',
    currency: 'HUF',
    language: 'Hungarian',
    population: '1.7M',
    timeZone: 'Europe/Budapest',
    coordinates: { lat: 47.4979, lon: 19.0402 },
    weather: '21 C',
    weatherScore: 76,
    bestSeason: 'April-June, September-October',
    cost: { accommodation: 3900, food: 1600, localTransport: 600, activities: 1300, miscellaneous: 800 },
    arrivalAllowance: 27000,
    image: 'https://images.unsplash.com/photo-1549877452-9c387954fbc2?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Buda Castle', distance: '2 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Buda', category: 'culture' },
      { name: 'Szechenyi Thermal Baths', distance: '4 km', rating: 4.4, entryFee: 2500, visitTime: '3 hours', area: 'City Park', category: 'wellness' },
      { name: 'Danube Promenade', distance: '1 km', rating: 4.7, entryFee: 0, visitTime: '1.5 hours', area: 'Waterfront', category: 'sightseeing' },
      { name: 'Parliament Building', distance: '2 km', rating: 4.7, entryFee: 1200, visitTime: '1.5 hours', area: 'Pest', category: 'culture' },
      { name: 'Fisherman\'s Bastion', distance: '2 km', rating: 4.6, entryFee: 600, visitTime: '1 hour', area: 'Buda', category: 'sightseeing' },
      { name: 'Great Market Hall', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Central', category: 'shopping' },
      { name: 'Ruin Bar District', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Pest', category: 'nightlife' },
      { name: 'Margaret Island', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Margaret Island', category: 'outdoor' },
      { name: 'Matthias Church', distance: '2 km', rating: 4.6, entryFee: 600, visitTime: '1 hour', area: 'Buda', category: 'culture' },
      { name: 'Jewish Quarter Synagogue', distance: '1 km', rating: 4.5, entryFee: 600, visitTime: '1.5 hours', area: 'Pest', category: 'culture' }
    ],
    itinerarySeeds: ['Danube Promenade', 'Buda Castle', 'Thermal bath visit', 'Great Market Hall', 'Parliament viewpoint', 'Ruin bar district', 'Margaret Island'],
    why: ['Affordable Europe feel', 'Strong public transport', 'Good attraction mix', 'Better for tighter budgets']
  },
  {
    slug: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    description: 'A compact but pricier Asia destination where short durations work better than long stays. It is best for standard budgets, with costs controlled by public transport and selective paid attractions.',
    capital: 'Singapore',
    region: 'Asia',
    currency: 'SGD',
    language: 'English, Malay, Mandarin, Tamil',
    population: '5.9M',
    timeZone: 'Asia/Singapore',
    coordinates: { lat: 1.3521, lon: 103.8198 },
    weather: '31 C',
    weatherScore: 75,
    bestSeason: 'February-April',
    cost: { accommodation: 5200, food: 1800, localTransport: 450, activities: 2100, miscellaneous: 900 },
    arrivalAllowance: 15000,
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Gardens by the Bay', distance: '2 km', rating: 4.7, entryFee: 1200, visitTime: '3 hours', area: 'Marina', category: 'outdoor' },
      { name: 'Marina Bay Sands', distance: '1 km', rating: 4.8, entryFee: 0, visitTime: '2 hours', area: 'Marina', category: 'sightseeing' },
      { name: 'Sentosa Island', distance: '8 km', rating: 4.5, entryFee: 1800, visitTime: '5 hours', area: 'Sentosa', category: 'adventure' },
      { name: 'Chinatown', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Central', category: 'culture' },
      { name: 'Singapore Botanic Gardens', distance: '3 km', rating: 4.7, entryFee: 0, visitTime: '2 hours', area: 'Central', category: 'outdoor' },
      { name: 'Little India', distance: '4 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Little India', category: 'culture' },
      { name: 'Orchard Road', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Central', category: 'shopping' },
      { name: 'ArtScience Museum', distance: '2 km', rating: 4.6, entryFee: 1500, visitTime: '2 hours', area: 'Marina', category: 'museum' },
      { name: 'Hawker Centres', distance: '0 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Various', category: 'food' },
      { name: 'Singapore Zoo', distance: '8 km', rating: 4.7, entryFee: 1600, visitTime: '3 hours', area: 'North', category: 'wildlife' }
    ],
    itinerarySeeds: ['Marina Bay walk', 'Gardens by the Bay', 'Chinatown food stop', 'Sentosa afternoon', 'Botanic Gardens', 'Little India', 'Hawker centre dinner'],
    why: ['Compact city', 'Good short trip fit', 'Transit is affordable', 'Attractions can be selected by budget']
  },
  {
    slug: 'switzerland',
    city: 'Lucerne',
    country: 'Switzerland',
    description: 'A premium Europe recommendation for users with a high budget and interest in mountain scenery. It should not be pushed to small budgets because accommodation and scenic transport are expensive.',
    capital: 'Bern',
    region: 'Europe',
    currency: 'CHF',
    language: 'German, French, Italian',
    population: '82K',
    timeZone: 'Europe/Zurich',
    coordinates: { lat: 47.0502, lon: 8.3093 },
    weather: '18 C',
    weatherScore: 82,
    bestSeason: 'June-September',
    cost: { accommodation: 11000, food: 4300, localTransport: 2400, activities: 5200, miscellaneous: 2200 },
    arrivalAllowance: 38000,
    image: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Lake Lucerne', distance: '1 km', rating: 4.8, entryFee: 0, visitTime: '2 hours', area: 'Waterfront', category: 'outdoor' },
      { name: 'Mount Pilatus', distance: '15 km', rating: 4.8, entryFee: 6500, visitTime: '6 hours', area: 'Pilatus', category: 'adventure' },
      { name: 'Chapel Bridge', distance: '1 km', rating: 4.7, entryFee: 0, visitTime: '1 hour', area: 'Old Town', category: 'sightseeing' },
      { name: 'Rigi Mountain', distance: '20 km', rating: 4.7, entryFee: 5200, visitTime: '5 hours', area: 'Rigi', category: 'adventure' },
      { name: 'Old Town', distance: '0 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Old Town', category: 'culture' },
      { name: 'Kapellbrucke Shops', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Old Town', category: 'shopping' },
      { name: 'Rosengart Collection', distance: '1 km', rating: 4.6, entryFee: 1800, visitTime: '2 hours', area: 'Old Town', category: 'museum' },
      { name: 'Lakeside Promenade', distance: '0 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Waterfront', category: 'outdoor' },
      { name: 'Swiss Transport Museum', distance: '3 km', rating: 4.7, entryFee: 1200, visitTime: '2.5 hours', area: 'Museum', category: 'museum' },
      { name: 'Jungfrau Day Trip', distance: '80 km', rating: 4.8, entryFee: 4800, visitTime: '8 hours', area: 'Jungfrau', category: 'day trip' }
    ],
    itinerarySeeds: ['Lake Lucerne walk', 'Chapel Bridge', 'Mount Pilatus', 'Old Town cafes', 'Scenic rail segment', 'Boat ride', 'Mountain viewpoint'],
    why: ['Luxury budget fit', 'Scenic premium route', 'Best for higher budgets', 'Strong comfort travel option']
  },
  {
    slug: 'barcelona',
    city: 'Barcelona',
    country: 'Spain',
    description: 'A vibrant Mediterranean city with stunning architecture, beaches, and lively culture. Perfect for travelers who want a mix of sightseeing, food, and nightlife without breaking the bank compared to other major European cities.',
    capital: 'Madrid',
    region: 'Europe',
    currency: 'EUR',
    language: 'Catalan, Spanish',
    population: '1.6M',
    timeZone: 'Europe/Madrid',
    coordinates: { lat: 41.3851, lon: 2.1734 },
    weather: '22 C',
    weatherScore: 86,
    bestSeason: 'May-June, September-October',
    cost: { accommodation: 6200, food: 2400, localTransport: 900, activities: 2200, miscellaneous: 1200 },
    arrivalAllowance: 30000,
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Sagrada Familia', distance: '3 km', rating: 4.7, entryFee: 2600, visitTime: '3 hours', area: 'Eixample', category: 'culture' },
      { name: 'Park Güell', distance: '8 km', rating: 4.8, entryFee: 1800, visitTime: '2 hours', area: 'Gracia', category: 'outdoor' },
      { name: 'Gothic Quarter', distance: '2 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Gothic Q.', category: 'culture' },
      { name: 'La Rambla', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'City Center', category: 'sightseeing' },
      { name: 'Montjuic Castle', distance: '4 km', rating: 4.6, entryFee: 600, visitTime: '2 hours', area: 'Montjuic', category: 'culture' },
      { name: 'Barcelona Beach', distance: '5 km', rating: 4.5, entryFee: 0, visitTime: '3 hours', area: 'Barceloneta', category: 'beach' },
      { name: 'Casa Batllo', distance: '3 km', rating: 4.7, entryFee: 2200, visitTime: '1.5 hours', area: 'Eixample', category: 'culture' },
      { name: 'Tapas Crawl', distance: '0 km', rating: 4.6, entryFee: 0, visitTime: '3 hours', area: 'Gothic Q.', category: 'food' },
      { name: 'National Art Museum', distance: '4 km', rating: 4.5, entryFee: 1200, visitTime: '2 hours', area: 'Montjuic', category: 'museum' },
      { name: 'Port Vell Waterfront', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Waterfront', category: 'sightseeing' }
    ],
    itinerarySeeds: ['Gothic Quarter walk', 'Sagrada Familia', 'Park Güell', 'Beach day', 'Montjuïc viewpoint', 'Tapas crawl', 'Las Ramblas evening'],
    why: ['Good European value', 'Iconic architecture', 'Beach and city mix', 'Vibrant nightlife']
  },
  {
    slug: 'rome',
    city: 'Rome',
    country: 'Italy',
    description: 'The Eternal City offers unmatched historical and cultural experiences. An essential destination for history lovers, featuring world-class museums, ancient ruins, and exceptional Italian cuisine.',
    capital: 'Rome',
    region: 'Europe',
    currency: 'EUR',
    language: 'Italian',
    population: '2.8M',
    timeZone: 'Europe/Rome',
    coordinates: { lat: 41.9028, lon: 12.4964 },
    weather: '23 C',
    weatherScore: 84,
    bestSeason: 'April-June, September-October',
    cost: { accommodation: 6800, food: 2600, localTransport: 850, activities: 2500, miscellaneous: 1300 },
    arrivalAllowance: 32000,
    image: 'https://images.unsplash.com/photo-1552832860-cfb67165eaf0?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Colosseum', distance: '2 km', rating: 4.8, entryFee: 1800, visitTime: '2 hours', area: 'Colosseum', category: 'culture' },
      { name: 'Vatican Museums', distance: '5 km', rating: 4.7, entryFee: 2000, visitTime: '4 hours', area: 'Vatican', category: 'museum' },
      { name: 'Roman Forum', distance: '1 km', rating: 4.7, entryFee: 1600, visitTime: '2 hours', area: 'Forum', category: 'culture' },
      { name: 'St. Peters Basilica', distance: '5 km', rating: 4.7, entryFee: 0, visitTime: '2 hours', area: 'Vatican', category: 'culture' },
      { name: 'Trevi Fountain', distance: '2 km', rating: 4.7, entryFee: 0, visitTime: '1 hour', area: 'Central', category: 'sightseeing' },
      { name: 'Pantheon', distance: '2 km', rating: 4.7, entryFee: 0, visitTime: '1 hour', area: 'Central', category: 'culture' },
      { name: 'Spanish Steps', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Central', category: 'sightseeing' },
      { name: 'Trastevere District', distance: '3 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Trastevere', category: 'culture' },
      { name: 'Gelato Trail', distance: '0 km', rating: 4.6, entryFee: 0, visitTime: '1.5 hours', area: 'Various', category: 'food' },
      { name: 'Roman Catacombs', distance: '5 km', rating: 4.5, entryFee: 1000, visitTime: '1.5 hours', area: 'Outskirts', category: 'culture' }
    ],
    itinerarySeeds: ['Colosseum and Forum', 'Vatican Museums', 'St. Peters Basilica', 'Trevi Fountain', 'Spanish Steps', 'Trastevere evening', 'Gelato trail'],
    why: ['Rich ancient history', 'World-class museums', 'Incredible food scene', 'Romantic atmosphere']
  },
  {
    slug: 'amsterdam',
    city: 'Amsterdam',
    country: 'Netherlands',
    description: 'A picturesque canal-filled city known for its bike culture, museums, and laid-back atmosphere. Great for travelers seeking a slower-paced European experience with excellent local food and culture.',
    capital: 'Amsterdam',
    region: 'Europe',
    currency: 'EUR',
    language: 'Dutch, English',
    population: '900K',
    timeZone: 'Europe/Amsterdam',
    coordinates: { lat: 52.3676, lon: 4.9041 },
    weather: '16 C',
    weatherScore: 79,
    bestSeason: 'May-June, September',
    cost: { accommodation: 6500, food: 2300, localTransport: 700, activities: 1800, miscellaneous: 1100 },
    arrivalAllowance: 28000,
    image: 'https://images.unsplash.com/photo-1534352173927-c94e22270312?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Canal Cruises', distance: '0.5 km', rating: 4.6, entryFee: 1400, visitTime: '1.5 hours', area: 'Canals', category: 'sightseeing' },
      { name: 'Van Gogh Museum', distance: '1 km', rating: 4.7, entryFee: 1500, visitTime: '3 hours', area: 'Museum Q.', category: 'museum' },
      { name: 'Anne Frank House', distance: '2 km', rating: 4.8, entryFee: 1200, visitTime: '2 hours', area: 'Canal Belt', category: 'culture' },
      { name: 'Canal Bike Ride', distance: '0 km', rating: 4.7, entryFee: 800, visitTime: '2 hours', area: 'Canals', category: 'outdoor' },
      { name: 'Red Light District Walk', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '1.5 hours', area: 'Old Center', category: 'culture' },
      { name: 'Dam Square', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '1 hour', area: 'Central', category: 'sightseeing' },
      { name: 'Cheese Tasting', distance: '2 km', rating: 4.6, entryFee: 500, visitTime: '1 hour', area: 'Central', category: 'food' },
      { name: 'Rijksmuseum', distance: '1 km', rating: 4.7, entryFee: 1500, visitTime: '3 hours', area: 'Museum Q.', category: 'museum' },
      { name: 'Albert Cuyp Market', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '1.5 hours', area: 'De Pijp', category: 'shopping' },
      { name: 'Brown Cafe Evening', distance: '0 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Various', category: 'food' }
    ],
    itinerarySeeds: ['Canal bike ride', 'Van Gogh Museum', 'Anne Frank House', 'Red Light District walk', 'Dam Square', 'Local cheese tasting', 'Brown cafe evening'],
    why: ['Bike-friendly city', 'World-class museums', 'Canal scenery', 'Relaxed vibe']
  },
  {
    slug: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    description: 'Japan\'s vibrant capital blends ancient traditions with cutting-edge modernity. From temples to neon-lit streets, excellent public transport, and incredibly diverse food experiences make it unforgettable.',
    capital: 'Tokyo',
    region: 'Asia',
    currency: 'JPY',
    language: 'Japanese, English (limited)',
    population: '37.4M',
    timeZone: 'Asia/Tokyo',
    coordinates: { lat: 35.6762, lon: 139.6503 },
    weather: '20 C',
    weatherScore: 80,
    bestSeason: 'March-May, September-November',
    cost: { accommodation: 5500, food: 2200, localTransport: 1100, activities: 2000, miscellaneous: 1100 },
    arrivalAllowance: 22000,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Senso-ji Temple', distance: '1 km', rating: 4.7, entryFee: 0, visitTime: '1.5 hours', area: 'Asakusa', category: 'culture' },
      { name: 'Shibuya Crossing', distance: '2 km', rating: 4.6, entryFee: 0, visitTime: '1 hour', area: 'Shibuya', category: 'sightseeing' },
      { name: 'Meiji Shrine', distance: '3 km', rating: 4.7, entryFee: 0, visitTime: '1 hour', area: 'Harajuku', category: 'culture' },
      { name: 'Takeshita Street', distance: '3 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Harajuku', category: 'shopping' },
      { name: 'Tokyo Skytree', distance: '8 km', rating: 4.6, entryFee: 2100, visitTime: '2 hours', area: 'Sumida', category: 'sightseeing' },
      { name: 'Tsukiji Outer Market', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Ginza', category: 'food' },
      { name: 'TeamLab Borderless', distance: '10 km', rating: 4.7, entryFee: 3200, visitTime: '3 hours', area: 'Odaiba', category: 'museum' },
      { name: 'Imperial Palace Garden', distance: '0 km', rating: 4.5, entryFee: 0, visitTime: '1.5 hours', area: 'Marunouchi', category: 'outdoor' },
      { name: 'Akihabara Electronics', distance: '4 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Akihabara', category: 'shopping' },
      { name: 'Tokyo Tower', distance: '3 km', rating: 4.5, entryFee: 1200, visitTime: '1.5 hours', area: 'Minato', category: 'sightseeing' },
      { name: 'Yoyogi Park', distance: '3 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Harajuku', category: 'outdoor' },
      { name: 'Ginza Shopping', distance: '2 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Ginza', category: 'shopping' }
    ],
    itinerarySeeds: ['Ramen alley dinner', 'Shinjuku neon walk', 'Capsule hotel', 'Mount Fuji day trip', 'Sushi restaurant'],
    why: ['Blend of tradition and modernity', 'Excellent public transport', 'Diverse food scene', 'Safe and efficient']
  },
  {
    slug: 'cairo',
    city: 'Cairo',
    country: 'Egypt',
    description: 'Home to the ancient pyramids and the Nile River, Cairo offers an unparalleled window into human civilization. Essential for history enthusiasts and those seeking a unique cultural experience in Africa.',
    capital: 'Cairo',
    region: 'Africa',
    currency: 'EGP',
    language: 'Arabic',
    population: '20.9M',
    timeZone: 'Africa/Cairo',
    coordinates: { lat: 30.0444, lon: 31.2357 },
    weather: '32 C',
    weatherScore: 72,
    bestSeason: 'October-April',
    cost: { accommodation: 3200, food: 1200, localTransport: 400, activities: 1600, miscellaneous: 600 },
    arrivalAllowance: 10000,
    image: 'https://images.unsplash.com/photo-1570859105036-e49f92a8fd80?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Great Pyramids of Giza', distance: '20 km', rating: 4.8, entryFee: 1400, visitTime: '3 hours', area: 'Giza', category: 'culture' },
      { name: 'Egyptian Museum', distance: '3 km', rating: 4.6, entryFee: 900, visitTime: '3 hours', area: 'Central', category: 'museum' },
      { name: 'Khan El-Khalili Bazaar', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '3 hours', area: 'Old Cairo', category: 'shopping' },
      { name: 'Sphinx', distance: '20 km', rating: 4.8, entryFee: 0, visitTime: '1.5 hours', area: 'Giza', category: 'culture' },
      { name: 'Nile River Cruise', distance: '0 km', rating: 4.6, entryFee: 2000, visitTime: '3 hours', area: 'Waterfront', category: 'sightseeing' },
      { name: 'Citadel of Saladin', distance: '3 km', rating: 4.5, entryFee: 800, visitTime: '2 hours', area: 'Old Cairo', category: 'culture' },
      { name: 'Al-Azhar Mosque', distance: '2 km', rating: 4.6, entryFee: 200, visitTime: '1.5 hours', area: 'Old Cairo', category: 'culture' },
      { name: 'Coptic Cairo Walk', distance: '4 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Coptic Cairo', category: 'culture' },
      { name: 'Solar Boat Museum', distance: '20 km', rating: 4.6, entryFee: 600, visitTime: '1.5 hours', area: 'Giza', category: 'museum' },
      { name: 'Local Food Tour', distance: '0 km', rating: 4.5, entryFee: 800, visitTime: '2 hours', area: 'Various', category: 'food' }
    ],
    itinerarySeeds: ['Pyramids of Giza tour', 'Sphinx visit', 'Egyptian Museum', 'Nile river cruise', 'Khan El-Khalili Bazaar', 'Local food tour', 'Coptic Cairo walk'],
    why: ['Ancient wonders', 'Unique cultural experience', 'Affordable pricing', 'Historical significance']
  },
  {
    slug: 'athens',
    city: 'Athens',
    country: 'Greece',
    description: 'The birthplace of Western democracy and classical civilization. Athens offers ancient ruins, Mediterranean cuisine, vibrant neighborhoods, and island-hopping opportunities from a well-priced base.',
    capital: 'Athens',
    region: 'Europe',
    currency: 'EUR',
    language: 'Greek',
    population: '3.2M',
    timeZone: 'Europe/Athens',
    coordinates: { lat: 37.9838, lon: 23.7275 },
    weather: '26 C',
    weatherScore: 88,
    bestSeason: 'May-June, September-October',
    cost: { accommodation: 4800, food: 1900, localTransport: 650, activities: 1600, miscellaneous: 900 },
    arrivalAllowance: 22000,
    image: 'https://images.unsplash.com/photo-1611395877245-d67df44ac1e2?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Acropolis and Parthenon', distance: '1 km', rating: 4.8, entryFee: 1600, visitTime: '3 hours', area: 'Acropolis', category: 'culture' },
      { name: 'Acropolis Museum', distance: '1 km', rating: 4.7, entryFee: 1300, visitTime: '2 hours', area: 'Central', category: 'museum' },
      { name: 'Plaka District', distance: '1 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Plaka', category: 'culture' },
      { name: 'Temple of Zeus', distance: '1 km', rating: 4.5, entryFee: 800, visitTime: '1.5 hours', area: 'Central', category: 'culture' },
      { name: 'Ancient Agora', distance: '1 km', rating: 4.5, entryFee: 600, visitTime: '1.5 hours', area: 'Agora', category: 'culture' },
      { name: 'Panathenaic Stadium', distance: '2 km', rating: 4.4, entryFee: 600, visitTime: '1 hour', area: 'Central', category: 'culture' },
      { name: 'National Museum', distance: '2 km', rating: 4.6, entryFee: 1200, visitTime: '2.5 hours', area: 'Omonia', category: 'museum' },
      { name: 'Local Taverna Dinner', distance: '0 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Plaka', category: 'food' },
      { name: 'Syntagma Square', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '1 hour', area: 'Central', category: 'sightseeing' },
      { name: 'National Library', distance: '1 km', rating: 4.5, entryFee: 300, visitTime: '1.5 hours', area: 'Central', category: 'museum' }
    ],
    itinerarySeeds: ['Acropolis tour', 'Parthenon sunset', 'Acropolis Museum', 'Plaka wandering', 'Local taverna dinner', 'Temple of Zeus', 'Island day trip'],
    why: ['Cradle of civilization', 'Well-priced European destination', 'Mediterranean island access', 'Ancient history lovers']
  },
  {
    slug: 'seoul',
    city: 'Seoul',
    country: 'South Korea',
    description: 'A dynamic city blending K-pop culture, Buddhist temples, and ultra-modern technology. Excellent for food lovers with affordable dining, efficient metro system, and unique cultural attractions.',
    capital: 'Seoul',
    region: 'Asia',
    currency: 'KRW',
    language: 'Korean, English (limited)',
    population: '9.7M',
    timeZone: 'Asia/Seoul',
    coordinates: { lat: 37.5665, lon: 126.978 },
    weather: '21 C',
    weatherScore: 81,
    bestSeason: 'April-May, September-October',
    cost: { accommodation: 4200, food: 1600, localTransport: 700, activities: 1500, miscellaneous: 800 },
    arrivalAllowance: 18000,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    attractions: [
      { name: 'Gyeongbokgung Palace', distance: '2 km', rating: 4.6, entryFee: 600, visitTime: '2 hours', area: 'Jongno', category: 'culture' },
      { name: 'Dongdaemun Design Plaza', distance: '1 km', rating: 4.5, entryFee: 0, visitTime: '1.5 hours', area: 'Dongdaemun', category: 'modern' },
      { name: 'Myeongdong Shopping', distance: '2 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Myeongdong', category: 'shopping' },
      { name: 'Changdeokgung Palace', distance: '2 km', rating: 4.7, entryFee: 600, visitTime: '2 hours', area: 'Jongno', category: 'culture' },
      { name: 'Jogyesa Temple', distance: '2 km', rating: 4.6, entryFee: 0, visitTime: '1.5 hours', area: 'Jongno', category: 'culture' },
      { name: 'N Seoul Tower', distance: '5 km', rating: 4.6, entryFee: 1200, visitTime: '2 hours', area: 'Namsan', category: 'sightseeing' },
      { name: 'Namsan Park', distance: '3 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Namsan', category: 'outdoor' },
      { name: 'Insadong Antique District', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Jongno', category: 'culture' },
      { name: 'Gangnam District', distance: '8 km', rating: 4.3, entryFee: 0, visitTime: '2 hours', area: 'Gangnam', category: 'modern' },
      { name: 'Han River Parks', distance: '0 km', rating: 4.5, entryFee: 0, visitTime: '2 hours', area: 'Han River', category: 'outdoor' },
      { name: 'Bukchon Hanok Village', distance: '1 km', rating: 4.6, entryFee: 0, visitTime: '2 hours', area: 'Jongno', category: 'culture' },
      { name: 'Namdaemun Market', distance: '1 km', rating: 4.4, entryFee: 0, visitTime: '2 hours', area: 'Jung', category: 'shopping' }
    ],
    itinerarySeeds: ['Korean BBQ dinner', 'Temple stay', 'K-pop studio tour', 'Noryangjin Fish Market', 'Korean cooking class'],
    why: ['K-culture hub', 'Excellent food value', 'Modern infrastructure', 'Temple and tradition']
  }
];

export const nearbyDestinations = [
  { slug: 'nandi-hills', city: 'Nandi Hills', country: 'India', baseCity: 'Bangalore', distanceKm: 62, weather: '24 C', weatherScore: 82, cost: { accommodation: 1500, food: 650, localTransport: 650, activities: 250, miscellaneous: 300 }, arrivalAllowance: 1600, attractions: ['Sunrise point', 'Tipu Drop', 'Hilltop walk'] },
  { slug: 'mysore', city: 'Mysore', country: 'India', baseCity: 'Bangalore', distanceKm: 145, weather: '27 C', weatherScore: 84, cost: { accommodation: 1700, food: 700, localTransport: 500, activities: 500, miscellaneous: 350 }, arrivalAllowance: 2200, attractions: ['Mysore Palace', 'Chamundi Hills', 'Devaraja Market'] },
  { slug: 'coorg', city: 'Coorg', country: 'India', baseCity: 'Bangalore', distanceKm: 250, weather: '22 C', weatherScore: 86, cost: { accommodation: 2300, food: 850, localTransport: 850, activities: 600, miscellaneous: 500 }, arrivalAllowance: 3000, attractions: ['Abbey Falls', 'Coffee estate', 'Raja Seat'] },
  { slug: 'chikmagalur', city: 'Chikmagalur', country: 'India', baseCity: 'Bangalore', distanceKm: 245, weather: '23 C', weatherScore: 85, cost: { accommodation: 2100, food: 800, localTransport: 800, activities: 550, miscellaneous: 450 }, arrivalAllowance: 2900, attractions: ['Mullayanagiri', 'Coffee estate', 'Hebbe Falls'] },
  { slug: 'ooty', city: 'Ooty', country: 'India', baseCity: 'Bangalore', distanceKm: 270, weather: '20 C', weatherScore: 80, cost: { accommodation: 2400, food: 900, localTransport: 850, activities: 650, miscellaneous: 500 }, arrivalAllowance: 3300, attractions: ['Botanical Garden', 'Ooty Lake', 'Doddabetta Peak'] }
];

export function formatINR(amount) {
  return `\u20B9${Math.round(Number(amount || 0)).toLocaleString('en-IN')}`;
}

export function formatINRRange(amount, spread = 0.12) {
  const value = Number(amount || 0);
  return `${formatINR(value * (1 - spread))} - ${formatINR(value * (1 + spread))}`;
}

export function getTripDateRange(query = {}) {
  const fallbackFrom = defaultTripQuery.fromDate;
  const fallbackTo = defaultTripQuery.toDate;
  const fromDate = query.fromDate || fallbackFrom;
  const toDate = query.toDate || fallbackTo;
  const fromTime = new Date(`${fromDate}T00:00:00`).getTime();
  const toTime = new Date(`${toDate}T00:00:00`).getTime();

  if (Number.isNaN(fromTime) || Number.isNaN(toTime)) {
    return { fromDate: fallbackFrom, toDate: fallbackTo, days: 5 };
  }

  if (toTime < fromTime) {
    return { fromDate, toDate: fromDate, days: 1 };
  }

  const days = Math.max(1, Math.round((toTime - fromTime) / 86400000) + 1);
  return { fromDate, toDate, days };
}

export function formatTripDate(date) {
  if (!date) return 'Date pending';
  return new Date(`${date}T00:00:00`).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTripRange(query = {}) {
  const range = getTripDateRange(query);
  return `${formatTripDate(range.fromDate)} to ${formatTripDate(range.toDate)}`;
}

export function normalizeTripQuery(query = {}) {
  const range = getTripDateRange(query);
  return {
    budget: Math.max(0, Number(query.budget || defaultTripQuery.budget)),
    fromDate: range.fromDate,
    toDate: range.toDate,
    days: range.days,
    travelers: Math.max(1, Number(query.travelers || defaultTripQuery.travelers)),
    travelStyle: query.travelStyle || defaultTripQuery.travelStyle,
    destinationType: query.destinationType || defaultTripQuery.destinationType
  };
}

export function calculateTripCost(destination, query) {
  const normalized = normalizeTripQuery(query);
  const multipliers = styleMultipliers[normalized.travelStyle] || styleMultipliers.Standard;
  const dailyAccommodation = destination.cost.accommodation * multipliers.accommodation;
  const dailyFood = destination.cost.food * multipliers.food;
  const dailyTransport = destination.cost.localTransport * multipliers.localTransport;
  const dailyActivities = destination.cost.activities * multipliers.activities;
  const dailyMiscellaneous = destination.cost.miscellaneous * multipliers.miscellaneous;
  const perTravelerBeforeBuffer =
    (dailyAccommodation + dailyFood + dailyTransport + dailyActivities + dailyMiscellaneous) * normalized.days +
    destination.arrivalAllowance;
  const emergencyBuffer = perTravelerBeforeBuffer * multipliers.buffer;
  const perTraveler = perTravelerBeforeBuffer + emergencyBuffer;

  return {
    accommodation: dailyAccommodation * normalized.days * normalized.travelers,
    food: dailyFood * normalized.days * normalized.travelers,
    transport: (dailyTransport * normalized.days + destination.arrivalAllowance) * normalized.travelers,
    activities: dailyActivities * normalized.days * normalized.travelers,
    miscellaneous: dailyMiscellaneous * normalized.days * normalized.travelers,
    buffer: emergencyBuffer * normalized.travelers,
    total: perTraveler * normalized.travelers
  };
}

export function getFeasibility(totalBudget, estimatedCost) {
  const budget = Number(totalBudget || 0);
  const ratio = estimatedCost > 0 ? budget / estimatedCost : 0;
  const score = Math.max(0, Math.min(100, Math.round(ratio * 100)));
  const remaining = Math.max(0, budget - estimatedCost);
  const additional = Math.max(0, estimatedCost - budget);

  if (ratio >= 1) {
    return { status: 'Affordable', score: Math.min(100, 90 + Math.round((ratio - 1) * 12)), remaining, additional };
  }

  if (ratio >= 0.85) {
    return { status: 'Almost Affordable', score: Math.max(70, score), remaining, additional };
  }

  if (ratio >= 0.5) {
    return { status: 'Tight Budget', score, remaining, additional };
  }

  if (ratio >= 0.3) {
    return { status: 'Difficult', score, remaining, additional };
  }

  return { status: 'Not Feasible', score, remaining, additional };
}

export function getAffordabilityAdvice(query, cheapestRequired) {
  const budget = Number(query.budget || 0);
  const shortfall = Math.max(0, cheapestRequired - budget);

  if (query.travelStyle === 'Luxury' && shortfall > 0) {
    return {
      title: 'Luxury is outside this budget',
      message: `Add around ${formatINRRange(shortfall, 0.08)} more, or choose one of the budget-friendly recommendations shown here.`
    };
  }

  return {
    title: 'This budget is too tight for the selected filters',
    message: `Add around ${formatINRRange(shortfall, 0.08)} more, reduce days or travelers, or explore the lower-cost alternatives below.`
  };
}

export function getFeasibilityLabel(score) {
  if (score >= 90) return 'Fully Feasible';
  if (score >= 70) return 'Affordable';
  if (score >= 50) return 'Tight Budget';
  if (score >= 30) return 'Difficult';
  return 'Not Recommended';
}

export function getBudgetRanges(estimatedCost) {
  return {
    minimum: estimatedCost * 0.88,
    expected: estimatedCost,
    comfortable: estimatedCost * 1.16,
    ideal: estimatedCost * 1.28
  };
}

export function getSupportedStyle(destination, query) {
  const styles = ['Budget', 'Standard', 'Luxury'];
  const affordableStyles = styles.filter((style) => {
    const cost = calculateTripCost(destination, { ...query, travelStyle: style }).total;
    return Number(query.budget || 0) >= cost;
  });

  return affordableStyles.at(-1) || 'Budget';
}

function getWeatherMode(forecast) {
  const condition = forecast?.condition?.toLowerCase() || '';
  if (condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm') || condition.includes('snow')) {
    return 'Rain';
  }

  if (condition.includes('clear') || condition.includes('sun') || condition.includes('mainly clear')) {
    return 'Sunny';
  }

  return 'Mixed';
}

function getTripPace(days) {
  if (days <= 3) return 'Short';
  if (days <= 6) return 'Medium';
  return 'Long';
}

function getActivityCost(attraction, destination, query) {
  const baseFee = Number(attraction.entryFee || 0);
  const styleExtra = query.travelStyle === 'Luxury' ? 1800 : query.travelStyle === 'Standard' ? 650 : 150;
  const transferExtra = attraction.dayTrip ? destination.cost.localTransport * 1.4 : destination.cost.localTransport * 0.35;
  return Math.round((baseFee + styleExtra + transferExtra) * query.travelers);
}

function classifyAttraction(source, index, destination) {
  const name = typeof source === 'string' ? source : source.name;
  const visitTime = typeof source === 'string' ? null : source.visitTime;
  const entryFee = typeof source === 'string' ? 0 : Number(source.entryFee || 0);
  const lowerName = name.toLowerCase();
  const areaKeywords = [
    ['beach', 'Coast'],
    ['river', 'Waterfront'],
    ['lake', 'Waterfront'],
    ['marina', 'Waterfront'],
    ['mall', 'Central'],
    ['market', 'Market District'],
    ['bazaar', 'Market District'],
    ['palace', 'Old City'],
    ['fort', 'Old City'],
    ['castle', 'Old City'],
    ['museum', 'Museum Quarter'],
    ['temple', 'Heritage Core'],
    ['mosque', 'Heritage Core'],
    ['church', 'Heritage Core'],
    ['garden', 'Green Belt'],
    ['park', 'Green Belt'],
    ['waterfall', 'Day Trip Zone'],
    ['island', 'Day Trip Zone'],
    ['safari', 'Day Trip Zone'],
    ['mount', 'Day Trip Zone'],
    ['caves', 'Day Trip Zone']
  ];
  const area = areaKeywords.find(([keyword]) => lowerName.includes(keyword))?.[1] || (index < 3 ? 'Central' : `${destination.city} Local Area`);
  const indoorKeywords = ['museum', 'mall', 'palace', 'market', 'bazaar', 'cathedral', 'mosque', 'temple', 'church', 'aquarium', 'gallery'];
  const outdoorKeywords = ['beach', 'garden', 'park', 'fort', 'walk', 'lake', 'river', 'waterfall', 'island', 'safari', 'mount', 'cruise'];
  const isIndoor = indoorKeywords.some((keyword) => lowerName.includes(keyword));
  const isOutdoor = outdoorKeywords.some((keyword) => lowerName.includes(keyword));
  const dayTrip = lowerName.includes('day trip') || area === 'Day Trip Zone' || lowerName.includes('sintra') || lowerName.includes('dudhsagar') || lowerName.includes('ha long');
  const category = dayTrip ? 'day trip' : isIndoor ? 'culture' : isOutdoor ? 'outdoor' : index % 2 === 0 ? 'landmark' : 'food';
  const costTier = entryFee === 0 ? 'free' : entryFee <= 700 ? 'low' : entryFee <= 2200 ? 'standard' : 'premium';
  const durationHours = visitTime?.includes('Full') ? 7 : Number.parseFloat(visitTime) || (dayTrip ? 6 : category === 'food' ? 2 : 2.5);

  return {
    name,
    area,
    category,
    setting: isIndoor && !isOutdoor ? 'indoor' : isOutdoor && !isIndoor ? 'outdoor' : 'mixed',
    costTier,
    entryFee,
    durationHours,
    priority: index + 1,
    dayTrip
  };
}

function buildAttractionDatabase(destination) {
  const baseAttractions = (destination.attractions || []).map((attraction, index) => classifyAttraction(attraction, index, destination));
  const seedAttractions = (destination.itinerarySeeds || []).map((name, index) => classifyAttraction(name, index + baseAttractions.length, destination));
  const unique = [...baseAttractions, ...seedAttractions].reduce((items, attraction) => {
    if (!items.some((item) => item.name.toLowerCase() === attraction.name.toLowerCase())) {
      items.push(attraction);
    }
    return items;
  }, []);

  return unique.map((attraction, index) => ({
    ...attraction,
    priority: index < 3 ? index + 1 : attraction.priority + 2
  }));
}

function filterAttractionsByTrip(attractions, query) {
  const pace = getTripPace(query.days);
  const byPace = pace === 'Short'
    ? attractions.filter((attraction) => attraction.priority <= 6 && !attraction.dayTrip)
    : pace === 'Medium'
      ? attractions.filter((attraction) => attraction.priority <= 10 || ['culture', 'food', 'landmark'].includes(attraction.category))
      : attractions;
  const byStyle = byPace.filter((attraction) => {
    if (query.travelStyle === 'Budget') return ['free', 'low'].includes(attraction.costTier);
    if (query.travelStyle === 'Luxury') return attraction.costTier !== 'free' || attraction.category === 'landmark' || attraction.dayTrip;
    return attraction.costTier !== 'premium' || attraction.priority <= 4;
  });

  return byStyle.length >= 4 ? byStyle : byPace;
}

function chooseAttractionsForDay(pool, dayNumber, query, destination, forecast) {
  const weatherMode = getWeatherMode(forecast);
  const targetHours = dayNumber === 1 ? 4.5 : 6.5;
  const maxAttractions = query.days <= 3 ? 2 : query.days <= 6 ? 3 : 4;
  const weatherRank = (attraction) => {
    if (weatherMode === 'Rain') return attraction.setting === 'indoor' ? 0 : attraction.setting === 'mixed' ? 1 : 3;
    if (weatherMode === 'Sunny') return attraction.setting === 'outdoor' ? 0 : attraction.setting === 'mixed' ? 1 : 2;
    return 1;
  };
  const sorted = [...pool].sort((first, second) => weatherRank(first) - weatherRank(second) || first.priority - second.priority);
  const anchor = sorted[0];

  if (!anchor) return [];

  const nearby = sorted.filter((attraction) => attraction.area === anchor.area);
  const fallback = sorted.filter((attraction) => attraction.area !== anchor.area);
  const selected = [];
  let usedHours = 0;
  let usedCost = 0;
  const dailyActivityBudget = Math.max(destination.cost.activities * query.travelers * (query.travelStyle === 'Luxury' ? 1.6 : query.travelStyle === 'Budget' ? 0.85 : 1.1), 500);

  [...nearby, ...fallback].forEach((attraction) => {
    const cost = getActivityCost(attraction, destination, query);
    if (selected.length >= maxAttractions || usedHours + attraction.durationHours > targetHours || usedCost + cost > dailyActivityBudget * 1.35) {
      return;
    }

    selected.push({ ...attraction, estimatedCost: cost });
    usedHours += attraction.durationHours;
    usedCost += cost;
  });

  return selected;
}

function createActivityText(activity) {
  return `${activity.name} (${activity.durationHours} hrs, ${activity.area}, ${activity.costTier})`;
}

export function generateItinerary(destination, query, weatherForecast = []) {
  const normalized = normalizeTripQuery(query);
  const attractionPool = filterAttractionsByTrip(buildAttractionDatabase(destination), normalized);
  const remainingAttractions = [...attractionPool];
  const dailyBaseSpend = Math.round((destination.cost.accommodation + destination.cost.food + destination.cost.localTransport + destination.cost.miscellaneous) * normalized.travelers);
  const totalDailyBudget = normalized.budget / normalized.days;

  return Array.from({ length: normalized.days }, (_, index) => {
    const dayNumber = index + 1;
    const date = new Date(new Date(`${normalized.fromDate}T00:00:00`).getTime() + index * 86400000).toISOString().slice(0, 10);
    const forecast = weatherForecast.find((item) => item.date === date);
    const isLastDay = dayNumber === normalized.days;

    if (isLastDay) {
      const departureActivities = [
        { name: 'Hotel checkout and luggage storage', area: 'Hotel', category: 'departure', setting: 'indoor', costTier: 'free', durationHours: 1, estimatedCost: 0 },
        { name: `${destination.city} souvenir shopping`, area: 'Market District', category: 'shopping', setting: 'mixed', costTier: normalized.travelStyle === 'Luxury' ? 'premium' : 'low', durationHours: 2, estimatedCost: Math.round(destination.cost.miscellaneous * normalized.travelers * (normalized.travelStyle === 'Luxury' ? 1.8 : 0.8)) },
        { name: 'Airport transfer and buffer time', area: 'Transit', category: 'transfer', setting: 'mixed', costTier: 'standard', durationHours: 2.5, estimatedCost: Math.round(destination.arrivalAllowance * normalized.travelers * 0.45) }
      ];
      const estimatedSpend = dailyBaseSpend + departureActivities.reduce((sum, activity) => sum + activity.estimatedCost, 0);

      return {
        day: dayNumber,
        date,
        title: 'Checkout, shopping, and departure buffer',
        description: `Keep the final day practical with checkout, last-minute shopping, airport transfer, and enough buffer time to avoid rushing.`,
        weatherMode: getWeatherMode(forecast),
        area: 'Hotel, market, and transit',
        estimatedSpend,
        withinBudget: estimatedSpend <= totalDailyBudget * 1.2,
        activities: departureActivities.map((activity) => ({ ...activity, text: createActivityText(activity) }))
      };
    }

    const selectedAttractions = chooseAttractionsForDay(remainingAttractions, dayNumber, normalized, destination, forecast);
    selectedAttractions.forEach((activity) => {
      const usedIndex = remainingAttractions.findIndex((item) => item.name === activity.name);
      if (usedIndex >= 0) remainingAttractions.splice(usedIndex, 1);
    });
    const arrivalActivities = dayNumber === 1
      ? [{ name: 'Arrival, check-in, and local orientation walk', area: 'Hotel Area', category: 'arrival', setting: 'mixed', costTier: 'free', durationHours: 2, estimatedCost: Math.round(destination.cost.localTransport * normalized.travelers * 0.5) }]
      : [];
    const activities = [...arrivalActivities, ...selectedAttractions].map((activity) => ({ ...activity, text: createActivityText(activity) }));
    const estimatedSpend = dailyBaseSpend + activities.reduce((sum, activity) => sum + activity.estimatedCost, 0);
    const primaryArea = selectedAttractions[0]?.area || 'Local Area';
    const weatherMode = getWeatherMode(forecast);

    return {
      day: dayNumber,
      date,
      title: dayNumber === 1 ? `Arrival and ${primaryArea}` : `${primaryArea} sightseeing route`,
      description: `${weatherMode === 'Rain' ? 'Indoor-friendly picks are prioritized.' : weatherMode === 'Sunny' ? 'Outdoor sights are prioritized.' : 'The route balances indoor and outdoor stops.'} Attractions are grouped around ${primaryArea} to reduce transfer time and keep the day realistic.`,
      weatherMode,
      area: primaryArea,
      estimatedSpend,
      withinBudget: estimatedSpend <= totalDailyBudget * 1.2,
      activities
    };
  });
}

export function scoreDestination(destination, query) {
  const normalized = normalizeTripQuery(query);
  const breakdown = calculateTripCost(destination, normalized);
  const feasibility = getFeasibility(normalized.budget, breakdown.total);
  const regionFit = normalized.destinationType === 'Anywhere' || normalized.destinationType === destination.region ? 8 : 0;
  const weatherFit = Math.round(destination.weatherScore / 10);
  const durationFit = normalized.days <= 3 && destination.region === 'Europe' ? 0 : 6;
  const score = Math.min(100, feasibility.score + regionFit + weatherFit + durationFit);
  const ranges = getBudgetRanges(breakdown.total);

  return {
    ...destination,
    breakdown,
    feasibility: { ...feasibility, label: getFeasibilityLabel(feasibility.score) },
    budgetMatch: Math.min(100, Math.round((normalized.budget / breakdown.total) * 100)),
    recommendationScore: score,
    budgetRanges: ranges,
    itinerary: generateItinerary(destination, normalized),
    supportedStyle: getSupportedStyle(destination, normalized)
  };
}

export function getRecommendations(query) {
  const normalized = normalizeTripQuery(query);
  const pool = destinations.filter((destination) => normalized.destinationType === 'Anywhere' || destination.region === normalized.destinationType);
  const ranked = (pool.length ? pool : destinations)
    .map((destination) => scoreDestination(destination, normalized))
    .sort((first, second) => second.recommendationScore - first.recommendationScore);
  const affordableAlternatives = destinations
    .map((destination) => scoreDestination(destination, { ...normalized, destinationType: 'Anywhere', travelStyle: 'Budget' }))
    .filter((destination) => destination.feasibility.status !== 'Not Feasible')
    .sort((first, second) => second.recommendationScore - first.recommendationScore)
    .slice(0, 4);
  const cheapestRequired = Math.min(...ranked.map((destination) => destination.breakdown.total));

  return {
    recommended: ranked.filter((destination) => destination.feasibility.status !== 'Not Feasible').slice(0, 6),
    excluded: ranked.filter((destination) => destination.feasibility.status === 'Not Feasible'),
    alternatives: affordableAlternatives,
    advice: ranked.every((destination) => destination.feasibility.status === 'Not Feasible') ? getAffordabilityAdvice(normalized, cheapestRequired) : null
  };
}

export function getNearbyRecommendations(query) {
  const normalized = normalizeTripQuery({ ...query, destinationType: 'Nearby' });
  return nearbyDestinations
    .map((destination) => {
      const enriched = {
        ...destination,
        capital: 'New Delhi',
        region: 'Nearby',
        currency: 'INR',
        language: 'Kannada, Hindi, English',
        population: 'Regional destination',
        timeZone: 'Asia/Kolkata',
        bestSeason: 'October-February',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        description: `${destination.city} is a nearby short-trip option from ${destination.baseCity}, useful when the budget is small and travel time matters. It keeps the plan practical with fewer transfers and lower daily costs.`,
        attractions: destination.attractions.map((name, index) => ({
          name,
          distance: `${2 + index * 4} km`,
          rating: 4.3 + index / 10,
          entryFee: index === 0 ? 0 : 150 + index * 100,
          visitTime: index === 0 ? '1.5 hours' : '2 hours'
        })),
        itinerarySeeds: destination.attractions,
        why: ['Nearby from your location', 'Fits short trips', 'Lower transit cost', 'Practical for small budgets']
      };
      return scoreDestination(enriched, normalized);
    })
    .sort((first, second) => second.recommendationScore - first.recommendationScore);
}

export function findDestination(slug) {
  return [...destinations, ...getNearbyRecommendations(defaultTripQuery)].find((destination) => destination.slug === slug);
}

export function createSavedTrip(destination, query) {
  const scored = destination.breakdown ? destination : scoreDestination(destination, query);
  return {
    id: crypto.randomUUID(),
    destinationSlug: scored.slug,
    destination: scored.city,
    country: scored.country,
    region: scored.region,
    budget: Number(query.budget || 0),
    fromDate: getTripDateRange(query).fromDate,
    toDate: getTripDateRange(query).toDate,
    days: getTripDateRange(query).days,
    travelers: Number(query.travelers || 0),
    travelStyle: query.travelStyle,
    estimatedCost: scored.breakdown.total,
    budgetRange: scored.budgetRanges,
    status: scored.feasibility.status,
    feasibilityScore: scored.feasibility.score,
    itinerary: scored.itinerary,
    breakdown: scored.breakdown,
    timestamp: new Date().toISOString()
  };
}

export function buildBudgetPlannerDownload(trip) {
  const itineraryLines = (trip.itinerary || [])
    .map((day) => {
      const activities = (day.activities || []).map((activity) => {
        if (typeof activity === 'string') return `  - ${activity}`;
        return `  - ${activity.name} | ${activity.durationHours} hrs | ${activity.area} | ${formatINR(activity.estimatedCost || 0)}`;
      }).join('\n');
      return `Day ${day.day}: ${day.title}\n${day.description || ''}\nEstimated Spend: ${formatINR(day.estimatedSpend || 0)}\n${activities}`;
    })
    .join('\n\n');

  return [
    'Smart Travel Planner - Budget Planner',
    '',
    `Destination: ${trip.destination}, ${trip.country}`,
    `Region: ${trip.region}`,
    `Travel Style: ${trip.travelStyle}`,
    `Dates: ${formatTripRange(trip)} (${trip.days} days)`,
    `Travelers: ${trip.travelers}`,
    `Trip Budget: ${formatINR(trip.budget)}`,
    `Estimated Budget Range: ${formatINRRange(trip.estimatedCost)}`,
    `Feasibility: ${trip.status} (${trip.feasibilityScore}%)`,
    '',
    'Estimated Breakdown Ranges',
    `Accommodation: ${formatINRRange(trip.breakdown?.accommodation || 0)}`,
    `Food: ${formatINRRange(trip.breakdown?.food || 0)}`,
    `Transport: ${formatINRRange(trip.breakdown?.transport || 0)}`,
    `Activities: ${formatINRRange(trip.breakdown?.activities || 0)}`,
    `Miscellaneous: ${formatINRRange(trip.breakdown?.miscellaneous || 0)}`,
    `Emergency Buffer: ${formatINRRange(trip.breakdown?.buffer || 0)}`,
    '',
    'Generated Itinerary',
    itineraryLines,
    '',
    'Note: These are planning ranges, not exact live prices. Recheck flights, stays, visas, and local transport before booking.'
  ].join('\n');
}

export function downloadBudgetPlanner(trip) {
  const content = buildBudgetPlannerDownload(trip);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${trip.destination.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-budget-planner.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
