import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';

/**
 * Composant Navbar - Navigation principale de StreamFlix
 * Affiche le logo, les liens de navigation et la barre de recherche
 */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Effet pour détecter le scroll et changer le style de la navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navbarStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    height: '70px',
    background: scrolled ? '#141414' : 'linear-gradient(180deg, rgba(0,0,0,0.7) 10%, transparent 100%)',
    transition: 'background-color 0.4s ease'
  };

  const logoStyles = {
    fontSize: '28px',
    fontWeight: '900',
    color: 'white',
    fontFamily: 'Arial Black, Arial, sans-serif',
    letterSpacing: '-1px',
    textDecoration: 'none'
  };

  const quizLinkStyles = {
    background: 'rgba(229, 9, 20, 0.2)',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    border: '1px solid rgba(229, 9, 20, 0.5)',
    color: 'white',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  };

  return (
    <header style={navbarStyles}>
      <nav className="container d-flex justify-content-between align-items-center h-100">
        {/* Logo StreamFlix */}
        <div className="navbar-brand">
          <Link to="/" style={logoStyles}>
            <span>
              Stream<span style={{color: '#e50914'}}>Flix</span>
            </span>
          </Link>
        </div>

        {/* Navigation Desktop */}
        <div className="d-none d-lg-flex align-items-center gap-4">
          <ul className="nav-links d-flex list-unstyled mb-0 gap-4">
            <li>
              <NavLink to="/" className="nav-link">
                Films
              </NavLink>
            </li>
            <li>
              <NavLink to="/quiz" className="nav-link" style={quizLinkStyles}>
                🎬 Quiz Cinéma
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
