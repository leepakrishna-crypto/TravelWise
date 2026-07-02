export const popularDestinations = [
  {
    city: 'Tokyo',
    country: 'Japan',
    description: 'Neon skylines, serene gardens, and world-class transit.',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80'
  },
  {
    city: 'Paris',
    country: 'France',
    description: 'Iconic boulevards, museum days, and elegant cafe culture.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80'
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    description: 'Skyline luxury, desert escapes, and modern attractions.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80'
  },
  {
    city: 'Singapore',
    country: 'Singapore',
    description: 'Clean design, garden architecture, and culinary variety.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80'
  },
  {
    city: 'London',
    country: 'United Kingdom',
    description: 'Historic landmarks, riverfront walks, and global energy.',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80'
  },
  {
    city: 'New York',
    country: 'United States',
    description: 'Fast-moving culture, skyline views, and endless experiences.',
    image: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94a0?auto=format&fit=crop&w=900&q=80'
  }
];

export const featureCards = [
  ['Budget-Based Recommendations', 'Find destinations that fit a budget, trip length, and travel style.'],
  ['Itinerary Preview', 'See a sample day-by-day plan before you book anything.'],
  ['Destination Insights', 'Review currency, weather, language, and daily cost in one place.'],
  ['Saved Trips', 'Keep shortlisted destinations ready for later comparison.'],
  ['Local Travel History', 'Store recommendations and revisit them anytime.'],
  ['Trip Planning', 'Move from idea to itinerary without switching tools.']
];

export const travelRecommendations = [
  {
    city: 'Bangkok',
    country: 'Thailand',
    flag: '🇹🇭',
    region: 'Asia',
    styles: ['Budget', 'Standard'],
    travelTypes: ['Solo', 'Couple', 'Friends'],
    dailyCost: 8000,
    weather: '30°C',
    currency: 'THB',
    language: 'Thai',
    localTime: '5:30 PM',
    why: ['Fits budget', 'Good weather', 'Popular for solo travel', 'Suitable for 5 days'],
    itineraryFocus: {
      1: 'Classic city landmarks',
      2: 'Family-friendly attraction day',
      3: 'Local market and culture'
    },
    itineraryNote: {
      1: 'Start with the city icons so the trip feels anchored from day one.',
      2: 'Keep the middle day active but not rushed.',
      3: 'Use the last day for food, shopping, and easy movement.'
    },
    itinerary: {
      1: ['Grand Palace', 'Wat Pho'],
      2: ['Safari World'],
      3: ['Floating Market']
    }
  },
  {
    city: 'Bali',
    country: 'Indonesia',
    flag: '🇮🇩',
    region: 'Asia',
    styles: ['Budget', 'Standard'],
    travelTypes: ['Couple', 'Friends', 'Solo'],
    dailyCost: 9600,
    weather: '29°C',
    currency: 'IDR',
    language: 'Indonesian',
    localTime: '4:30 PM',
    why: ['Beach and culture balance', 'Great for couples', 'Strong 7-day fit', 'Comfortable mid-budget choice'],
    itineraryFocus: {
      1: 'Ubud culture and nature',
      2: 'Beach relaxation',
      3: 'Evening temple views'
    },
    itineraryNote: {
      1: 'A slow start works well after arrival.',
      2: 'This day balances activity with downtime.',
      3: 'Finish with a scenic sunset experience.'
    },
    itinerary: {
      1: ['Ubud Rice Terraces', 'Monkey Forest'],
      2: ['Seminyak Beach'],
      3: ['Temple Sunset Visit']
    }
  },
  {
    city: 'Hanoi',
    country: 'Vietnam',
    flag: '🇻🇳',
    region: 'Asia',
    styles: ['Budget', 'Standard'],
    travelTypes: ['Solo', 'Couple', 'Friends'],
    dailyCost: 7800,
    weather: '28°C',
    currency: 'VND',
    language: 'Vietnamese',
    localTime: '4:30 PM',
    why: ['Excellent budget value', 'Good for shorter trips', 'Popular with solo travelers', 'Food-focused city break'],
    itineraryFocus: {
      1: 'Old town exploration',
      2: 'Day trip adventure',
      3: 'Street food and cafes'
    },
    itineraryNote: {
      1: 'Stay central to reduce transport time.',
      2: 'Reserve energy for the longer excursion.',
      3: 'End with an easy evening walk.'
    },
    itinerary: {
      1: ['Old Quarter Walk', 'Hoan Kiem Lake'],
      2: ['Ha Long Bay Day Trip'],
      3: ['Street Food Tour']
    }
  },
  {
    city: 'Lisbon',
    country: 'Portugal',
    flag: '🇵🇹',
    region: 'Europe',
    styles: ['Standard', 'Luxury'],
    travelTypes: ['Couple', 'Friends', 'Solo'],
    dailyCost: 11500,
    weather: '24°C',
    currency: 'EUR',
    language: 'Portuguese',
    localTime: '12:00 PM',
    why: ['Great European city break', 'Comfortable pace for 5 days', 'Nice weather', 'Works for couples and friends'],
    itineraryFocus: {
      1: 'Historic neighborhoods',
      2: 'Riverside landmarks',
      3: 'Day trip outside the city'
    },
    itineraryNote: {
      1: 'Use the first day for easy walking and orientation.',
      2: 'Mix monuments with slower café time.',
      3: 'Save the final day for a scenic excursion.'
    },
    itinerary: {
      1: ['Alfama', 'Tram 28'],
      2: ['Belém Tower'],
      3: ['Sintra Day Trip']
    }
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    region: 'Middle East',
    styles: ['Luxury', 'Standard'],
    travelTypes: ['Couple', 'Family', 'Friends'],
    dailyCost: 18000,
    weather: '34°C',
    currency: 'AED',
    language: 'Arabic',
    localTime: '2:00 PM',
    why: ['Premium experience', 'Family friendly', 'Strong 4-day itinerary', 'Good for luxury budgets'],
    itineraryFocus: {
      1: 'City icons and shopping',
      2: 'Desert experience',
      3: 'Waterfront evening'
    },
    itineraryNote: {
      1: 'Front-load the skyline sights while energy is highest.',
      2: 'The desert day gives the trip its signature moment.',
      3: 'A calmer final evening balances the pace.'
    },
    itinerary: {
      1: ['Burj Khalifa', 'Dubai Mall'],
      2: ['Desert Safari'],
      3: ['Marina Cruise']
    }
  },
  {
    city: 'Istanbul',
    country: 'Turkey',
    flag: '🇹🇷',
    region: 'Europe',
    styles: ['Budget', 'Standard'],
    travelTypes: ['Solo', 'Couple', 'Friends'],
    dailyCost: 8900,
    weather: '26°C',
    currency: 'TRY',
    language: 'Turkish',
    localTime: '12:30 PM',
    why: ['Strong value for money', 'Historic sightseeing', 'Flexible for 5 days', 'Good weather window'],
    itineraryFocus: {
      1: 'Landmark sightseeing',
      2: 'Market browsing',
      3: 'Scenic cruise'
    },
    itineraryNote: {
      1: 'This keeps the first day easy and rewarding.',
      2: 'The second day is good for wandering and souvenirs.',
      3: 'End with a view from the water.'
    },
    itinerary: {
      1: ['Hagia Sophia', 'Blue Mosque'],
      2: ['Grand Bazaar'],
      3: ['Bosphorus Cruise']
    }
  }
];

export const favoriteCurrencyPairs = [
  { from: 'USD', to: 'INR' },
  { from: 'EUR', to: 'INR' },
  { from: 'GBP', to: 'INR' },
  { from: 'AED', to: 'INR' }
];

export const worldClockCities = [
  { label: 'India', timezone: 'Asia/Kolkata' },
  { label: 'USA', timezone: 'America/New_York' },
  { label: 'UK', timezone: 'Europe/London' },
  { label: 'Japan', timezone: 'Asia/Tokyo' },
  { label: 'Singapore', timezone: 'Asia/Singapore' },
  { label: 'UAE', timezone: 'Asia/Dubai' }
];

export const currencyOptions = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'AED', name: 'UAE Dirham' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'SGD', name: 'Singapore Dollar' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'CHF', name: 'Swiss Franc' }
];
