import { useState, useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Heart, Sun, Moon, Menu, X, Pizza, Globe } from 'lucide-react';
import { AppContext } from '../App';

function Header() {
  const {
    theme,
    toggleTheme,
    lang,
    changeLang,
    favorites,
    setFavoritesOpen,
    t,
  } = useContext(AppContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const languages = [
    { code: 'EN', label: 'EN 🇬🇧' },
    { code: 'UZ', label: 'UZ 🇺🇿' },
    { code: 'RU', label: 'RU 🇷🇺' },
    { code: 'IT', label: 'IT 🇮🇹' },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="bp-header">
      <div className="bp-container bp-header-inner">
        <Link to="/" className="bp-logo" onClick={closeMenu}>
          <span className="bp-logo-badge">
            <Pizza size={24} strokeWidth={2.4} />
          </span>
          <span className="bp-logo-text">
            BELLA <span className="bp-logo-accent">PIZZA</span>
          </span>
        </Link>

        <nav className="bp-nav" aria-label="Main Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'bp-nav-link active' : 'bp-nav-link'
            }
          >
            {t.nav.home}
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) =>
              isActive ? 'bp-nav-link active' : 'bp-nav-link'
            }
          >
            {t.nav.menu}
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'bp-nav-link active' : 'bp-nav-link'
            }
          >
            {t.nav.about}
          </NavLink>
          <NavLink
            to="/delivery"
            className={({ isActive }) =>
              isActive ? 'bp-nav-link active' : 'bp-nav-link'
            }
          >
            {t.nav.delivery}
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? 'bp-nav-link active' : 'bp-nav-link'
            }
          >
            {t.nav.contact}
          </NavLink>
        </nav>

        <div className="bp-header-actions">
          <div className="bp-lang-switcher" title="Select Language">
            <Globe size={15} className="bp-lang-icon" />
            <select
              aria-label="Language selector"
              value={lang}
              onChange={(e) => changeLang(e.target.value)}
              className="bp-lang-select"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="bp-icon-btn bp-theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <button
            type="button"
            className="bp-icon-btn bp-fav-header-btn"
            onClick={() => setFavoritesOpen(true)}
            aria-label="Open Favorites"
            title={t.favorites.title}
          >
            <Heart
              size={19}
              fill={favorites.length > 0 ? 'currentColor' : 'none'}
            />
            <span className="bp-fav-count">{favorites.length}</span>
          </button>

          <button
            type="button"
            className="bp-icon-btn bp-burger-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="bp-mobile-menu">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? 'bp-mobile-link active' : 'bp-mobile-link'
            }
          >
            {t.nav.home}
          </NavLink>
          <NavLink
            to="/menu"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? 'bp-mobile-link active' : 'bp-mobile-link'
            }
          >
            {t.nav.menu}
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? 'bp-mobile-link active' : 'bp-mobile-link'
            }
          >
            {t.nav.about}
          </NavLink>
          <NavLink
            to="/delivery"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? 'bp-mobile-link active' : 'bp-mobile-link'
            }
          >
            {t.nav.delivery}
          </NavLink>
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? 'bp-mobile-link active' : 'bp-mobile-link'
            }
          >
            {t.nav.contact}
          </NavLink>
        </div>
      )}
    </header>
  );
}

export default Header;