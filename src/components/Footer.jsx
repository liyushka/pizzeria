import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Pizza, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { AppContext } from '../App';

function Footer() {
  const { t } = useContext(AppContext);

  return (
    <footer className="bp-footer">
      <div className="bp-footer-stripe" />
      <div className="bp-container bp-footer-grid">
        <div className="bp-footer-col">
          <Link to="/" className="bp-logo bp-footer-logo">
            <span className="bp-logo-badge">
              <Pizza size={24} strokeWidth={2.4} />
            </span>
            <span className="bp-logo-text">
              BELLA <span className="bp-logo-accent">PIZZA</span>
            </span>
          </Link>
          <p className="bp-footer-desc">{t.footer.tagline}</p>
          <div className="bp-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="bp-social-pill"
            >
              Instagram
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="bp-social-pill"
            >
              Telegram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="bp-social-pill"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="bp-footer-col">
          <h4 className="bp-footer-heading">{t.footer.navigation}</h4>
          <ul className="bp-footer-list">
            <li>
              <Link to="/">{t.nav.home}</Link>
            </li>
            <li>
              <Link to="/menu">{t.nav.menu}</Link>
            </li>
            <li>
              <Link to="/about">{t.nav.about}</Link>
            </li>
            <li>
              <Link to="/delivery">{t.nav.delivery}</Link>
            </li>
            <li>
              <Link to="/contact">{t.nav.contact}</Link>
            </li>
          </ul>
        </div>

        <div className="bp-footer-col">
          <h4 className="bp-footer-heading">{t.footer.hoursTitle}</h4>
          <ul className="bp-footer-list">
            <li className="bp-footer-icon-row">
              <Clock size={16} />
              <span>{t.footer.weekdays}</span>
            </li>
            <li className="bp-footer-icon-row">
              <Clock size={16} />
              <span>{t.footer.weekends}</span>
            </li>
          </ul>
        </div>

        <div className="bp-footer-col">
          <h4 className="bp-footer-heading">{t.footer.contactsTitle}</h4>
          <ul className="bp-footer-list">
            <li className="bp-footer-icon-row">
              <MapPin size={16} />
              <span>{t.footer.address}</span>
            </li>
            <li className="bp-footer-icon-row">
              <Phone size={16} />
              <span>+998 (90) 555-01-99 (Demo)</span>
            </li>
            <li className="bp-footer-icon-row">
              <Mail size={16} />
              <span>ciao@bellapizza-demo.uz</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bp-footer-bottom">
        <div className="bp-container bp-footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} BELLA PIZZA. {t.footer.rights}
          </span>
          <span>Made with 🍅 & 🧀 in Italian Summer Spirit</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;