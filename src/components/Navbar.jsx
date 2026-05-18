import { Link, useLocation } from 'react-router-dom';
import { FaUtensils } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <FaUtensils /> Smart Kitchen
      </Link>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/recipes" className={`nav-link ${isActive('/recipes')}`}>Recipes</Link>
        <Link to="/favorites" className={`nav-link ${isActive('/favorites')}`}>Favorites</Link>
        <Link to="/planner" className={`nav-link ${isActive('/planner')}`}>Planner</Link>
        {isAuthenticated ? (
          <button onClick={logout} className="btn btn-outline">Logout</button>
        ) : (
          <Link to="/login" className="btn btn-primary">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
