// components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../App";
import "./Navbar.css";

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">🌱</span>
          <span className="logo-text">PathFinder</span>
        </Link>

        {/* Desktop links */}
        <ul className="navbar-links">
          <li><Link to="/"        className={isActive("/")        ? "nav-link active" : "nav-link"}>Home</Link></li>
          <li><Link to="/wellness"className={isActive("/wellness") ? "nav-link active" : "nav-link"}>Wellness</Link></li>
          {isAuthenticated && (
            <>
              <li><Link to="/form"   className={isActive("/form")    ? "nav-link active" : "nav-link"}>My Profile</Link></li>
              <li><Link to="/test"   className={isActive("/test")    ? "nav-link active" : "nav-link"}>Take Test</Link></li>
              <li><Link to="/results"className={isActive("/results") ? "nav-link active" : "nav-link"}>Results</Link></li>
            </>
          )}
        </ul>

        {/* Auth buttons */}
        <div className="navbar-auth">
          {isAuthenticated ? (
            <>
              <span className="navbar-user">Hi, {user?.name?.split(" ")[0]} 👋</span>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"  className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={menuOpen ? "ham-line open" : "ham-line"} />
          <span className={menuOpen ? "ham-line open" : "ham-line"} />
          <span className={menuOpen ? "ham-line open" : "ham-line"} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar-mobile">
          <Link to="/"         className="mob-link" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/wellness" className="mob-link" onClick={() => setMenuOpen(false)}>Wellness</Link>
          {isAuthenticated && (
            <>
              <Link to="/form"    className="mob-link" onClick={() => setMenuOpen(false)}>My Profile</Link>
              <Link to="/test"    className="mob-link" onClick={() => setMenuOpen(false)}>Take Test</Link>
              <Link to="/results" className="mob-link" onClick={() => setMenuOpen(false)}>Results</Link>
            </>
          )}
          {isAuthenticated
            ? <button className="btn btn-outline btn-full mt-2" onClick={handleLogout}>Logout</button>
            : <div className="flex-col gap-1 mt-2">
                <Link to="/login"  className="btn btn-outline btn-full" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/signup" className="btn btn-primary btn-full" onClick={() => setMenuOpen(false)}>Sign Up</Link>
              </div>
          }
        </div>
      )}
    </nav>
  );
}
