import { Link, NavLink } from 'react-router-dom';

const links = [
  ['Home', '/'],
  ['Recommendations', '/recommendations'],
  ['Currency', '/currency'],
  ['Saved Trips', '/saved-trips'],
  ['Favorites', '/favorites'],
  ['Dashboard', '/dashboard']
];

export default function Navbar({ theme, toggleTheme }) {
  return (
    <div className="container-xxl pt-3">
      <nav className="navbar navbar-expand-lg navbar-glass px-3 px-lg-4 py-3">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2 text-decoration-none text-reset">
          <span className="brand-mark">ST</span>
          <span>Smart Travel Planner</span>
        </Link>
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-1 mt-3 mt-lg-0">
            {links.map(([label, path]) => (
              <NavLink key={path} to={path} end={path === '/'} className="nav-link px-lg-2 py-2">
                {label}
              </NavLink>
            ))}
            <button type="button" className="btn btn-accent ms-lg-3 mt-3 mt-lg-0" onClick={toggleTheme}>
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
