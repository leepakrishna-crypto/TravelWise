# Global Travel Assistant 🌍

A modern, feature-rich web application designed to help travelers plan their trips, explore destinations, manage budgets, convert currencies, and check weather conditions all in one place.

## ✨ Features

- **Home & Recommendations** - Discover travel recommendations and explore destination suggestions
- **Destination Details** - View comprehensive information about specific countries and destinations
- **Currency Converter** - Real-time currency conversion for travel budgeting
- **Weather Information** - Check weather conditions for your travel destinations
- **Budget Planner** - Plan and track your travel budget efficiently
- **Itinerary Planner** - Create and organize your travel itineraries
- **Saved Trips** - Save and manage your favorite trips
- **Favorites** - Keep track of your favorite destinations
- **Dashboard** - View travel analytics and statistics
- **Travel Notes** - Take notes and maintain a travel journal
- **World Clock** - Check time zones for multiple destinations
- **Light/Dark Theme** - Toggle between light and dark modes for comfortable viewing
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1
- **Build Tool**: Vite 8.0.16
- **Routing**: React Router DOM 6.30.1
- **Styling**: Bootstrap 5.3.7
- **HTTP Client**: Axios 1.11.0
- **Data Visualization**: Chart.js 4.5.0 with React ChartJS 2 5.3.0
- **Data Storage**: localStorage

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository** (or navigate to the project directory)

   ```bash
   cd TravelAssistant
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173` (or the port shown in your terminal)

## 📦 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── BudgetCalculator.jsx
│   ├── CountryCard.jsx
│   ├── CountryInsights.jsx
│   ├── CurrencyConverter.jsx
│   ├── ItineraryCard.jsx
│   ├── LoadingState.jsx
│   ├── Navbar.jsx
│   ├── SectionHeader.jsx
│   ├── StatCard.jsx
│   ├── TravelChart.jsx
│   └── WeatherCard.jsx
├── pages/               # Page components (routes)
│   ├── Home.jsx
│   ├── Recommendations.jsx
│   ├── DestinationDetails.jsx
│   ├── SavedTrips.jsx
│   ├── Favorites.jsx
│   ├── Dashboard.jsx
│   ├── Currency.jsx
│   ├── BudgetPlanner.jsx
│   ├── TravelPlanner.jsx
│   ├── Weather.jsx
│   ├── WorldClock.jsx
│   ├── TravelNotes.jsx
│   └── CountryInfo.jsx
├── services/            # API services
│   ├── countryService.js
│   ├── currencyService.js
│   └── weatherService.js
├── data/                # Mock data and utilities
│   ├── mockData.js
│   ├── travelAdvisor.js
│   └── travelInsights.js
├── utils/               # Utility functions
│   └── storage.js       # localStorage helper functions
├── App.jsx              # Main app component
└── main.jsx             # React entry point
```

## 🎯 Usage

### Development Workflow

1. Make changes to any file in the `src/` directory
2. Vite will automatically hot-reload your changes in the browser
3. Check the browser console for any errors or warnings

### Accessing Routes

The application supports the following routes:

- `/` - Home page
- `/recommendations` - Destination recommendations
- `/currency` - Currency converter
- `/destination/:slug` - Destination details page
- `/saved-trips` - Your saved trips
- `/dashboard` - Travel analytics dashboard
- `/favorites` - Your favorite destinations

### Theme Switching

Click the theme toggle button in the Navbar to switch between light and dark modes. Your preference is automatically saved.

### LocalStorage

The application uses localStorage to persist:
- Theme preference
- Saved trips
- Favorites
- Travel notes
- Budget data

## 🌐 API Integration

The application integrates with external services through the following service modules:

- **countryService.js** - Country and destination information
- **currencyService.js** - Real-time currency exchange rates
- **weatherService.js** - Weather data for destinations

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎨 Theming

The application supports light and dark themes with automatic theme switching. Theme preferences are saved in localStorage and persist across sessions.

CSS variables are defined for easy customization:
- Light theme: `data-theme="light"`
- Dark theme: `data-theme="dark"`

## 🔧 Configuration

- **Vite Configuration**: See `vite.config.js`
- **Bootstrap Customization**: Modify Bootstrap imports in component files
- **API Endpoints**: Configure service URLs in `src/services/`

## 📚 Components Overview

### Key Components

- **Navbar** - Navigation and theme toggle
- **CountryCard** - Displays country/destination preview
- **CurrencyConverter** - Interactive currency conversion tool
- **WeatherCard** - Weather information display
- **BudgetCalculator** - Trip budget planning and tracking
- **ItineraryCard** - Itinerary item display
- **TravelChart** - Data visualization for travel analytics
- **LoadingState** - Loading placeholder component

## 🐛 Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port.

### Dependencies Not Installing

Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Hot Reload Not Working

Restart the development server:
```bash
npm run dev
```

## 📝 Development Tips

- Use React DevTools extension for component debugging
- Check the browser console for API errors and warnings
- Use localStorage in browser DevTools to inspect persisted data
- Test on different screen sizes using browser DevTools device emulation

## 🚀 Deployment

To build for production:

```bash
npm run build
```

This creates an optimized build in the `dist/` directory. Deploy this directory to your hosting provider.

## 📄 License

This project is private and for personal use.

## 💡 Future Enhancements

- User authentication and profiles
- Social sharing features
- Integration with popular travel APIs
- Advanced filtering and search
- Mobile app version
- Offline support with service workers
- Trip sharing and collaboration

## 🤝 Contributing

Feel free to enhance this project with new features or improvements!

---

**Happy Travels! 🧳✈️**
