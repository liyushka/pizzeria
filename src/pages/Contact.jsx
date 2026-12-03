import { useState, useContext } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { AppContext } from '../App';

function Contact() {
  const { t } = useContext(AppContext);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError(t.contact.errorRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError(t.contact.errorEmail);
      return;
    }

    setError('');
    setSubmitted(true);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <div className="bp-page-enter">
      {/* Subpage Hero */}
      <section className="bp-subpage-hero bp-hero-basil">
        <div className="bp-container">
          <span className="bp-hero-pill">{t.contact.badge}</span>
          <h1 className="bp-subpage-title">{t.contact.title}</h1>
          <p className="bp-subpage-subtitle">{t.contact.subtitle}</p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bp-section bp-section-cream">
        <div className="bp-container bp-contact-grid">
          {/* Restaurant Info */}
          <div className="bp-contact-info-panel">
            <span className="bp-kicker bp-kicker-orange">
              {t.contact.infoKicker}
            </span>
            <h2 className="bp-section-title">{t.contact.infoTitle}</h2>
            <p className="bp-demo-note">{t.contact.demoDisclaimer}</p>

            <div className="bp-contact-cards">
              <div className="bp-contact-item">
                <span className="bp-contact-icon icon-red">
                  <MapPin size={22} />
                </span>
                <div>
                  <h4>{t.contact.addressLabel}</h4>
                  <p>{t.footer.address}</p>
                </div>
              </div>

              <div className="bp-contact-item">
                <span className="bp-contact-icon icon-orange">
                  <Phone size={22} />
                </span>
                <div>
                  <h4>{t.contact.phoneLabel}</h4>
                  <p>+998 (90) 555-01-99 (Demo)</p>
                </div>
              </div>

              <div className="bp-contact-item">
                <span className="bp-contact-icon icon-yellow">
                  <Mail size={22} />
                </span>
                <div>
                  <h4>Email</h4>
                  <p>ciao@bellapizza-demo.uz</p>
                </div>
              </div>

              <div className="bp-contact-item">
                <span className="bp-contact-icon icon-green">
                  <Clock size={22} />
                </span>
                <div>
                  <h4>{t.footer.hoursTitle}</h4>
                  <p>{t.footer.weekdays}</p>
                  <p>{t.footer.weekends}</p>
                </div>
              </div>
            </div>

            <div className="bp-contact-socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="bp-btn bp-btn-yellow"
              >
                Instagram
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="bp-btn bp-btn-red"
              >
                Telegram
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bp-contact-form-card">
            <h3>{t.contact.formTitle}</h3>
            <p className="bp-form-helper">{t.contact.formDemoNote}</p>

            {error && (
              <div className="bp-form-alert bp-alert-error" role="alert">
                <AlertCircle size={19} />
                <span>{error}</span>
              </div>
            )}

            {submitted && (
              <div className="bp-form-alert bp-alert-success" role="status">
                <CheckCircle2 size={19} />
                <span>{t.contact.successMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="bp-form">
              <div className="bp-form-group">
                <label htmlFor="fullName">{t.contact.fullName} *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder={t.contact.namePlaceholder}
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="bp-form-group">
                <label htmlFor="email">{t.contact.email} *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@mail.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="bp-form-group">
                <label htmlFor="phone">{t.contact.phone}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="bp-form-group">
                <label htmlFor="message">{t.contact.message} *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder={t.contact.messagePlaceholder}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="bp-btn bp-btn-red bp-submit-btn">
                <Send size={18} />
                <span>{t.contact.sendBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;