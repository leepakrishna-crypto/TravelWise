import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Recommendations from './pages/Recommendations';
import DestinationDetails from './pages/DestinationDetails';
import SavedTrips from './pages/SavedTrips';
import Favorites from './pages/Favorites';
import Dashboard from './pages/Dashboard';
import Currency from './pages/Currency';
import './App.css';
import { readStorage, writeStorage } from './utils/storage';

const THEME_KEY = 'gta-theme';

export default function App() {
  const [theme, setTheme] = useState(() => readStorage(THEME_KEY, 'light'));

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    writeStorage(THEME_KEY, theme);
  }, [theme]);

  const themeContext = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
    }),
    [theme]
  );

  return (
    <div className={`app-shell theme-${theme}`}>
      <Navbar {...themeContext} />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/currency" element={<Currency />} />
          <Route path="/destination/:slug" element={<DestinationDetails />} />
          <Route path="/saved-trips" element={<SavedTrips />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
