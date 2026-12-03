import { useContext } from 'react';
import { Link } from 'react-router-dom';
import {
  Pizza,
  ClipboardCheck,
  Flame,
  Smile,
  Truck,
  MapPin,
  Clock,
  ShieldCheck,
  Phone,
  Info,
} from 'lucide-react';
import { AppContext } from '../App';

function Delivery() {
  const { t } = useContext(AppContext);

  const steps = [
    {
      num: '01',
      icon: <Pizza size={28} />,
      title: t.delivery.steps.s1Title,
      desc: t.delivery.steps.s1Desc,
      badgeClass: 'step-red',
    },
    {
      num: '02',
      icon: <ClipboardCheck size={28} />,
      title: t.delivery.steps.s2Title,
      desc: t.delivery.steps.s2Desc,
      badgeClass: 'step-orange',
    },
    {
      num: '03',
      icon: <Flame size={28} />,
      title: t.delivery.steps.s3Title,
      desc: t.delivery.steps.s3Desc,
      badgeClass: 'step-yellow',
    },
    {
      num: '04',
      icon: <Smile size={28} />,
      title: t.delivery.steps.s4Title,
      desc: t.delivery.steps.s4Desc,
      badgeClass: 'step-green',
    },
  ];

  return (
    <div className="bp-page-enter">
      {/* Subpage Hero */}
      <section className="bp-subpage-hero bp-hero-yellow">
        <div className="bp-container">
          <span className="bp-hero-pill bp-pill-dark">{t.delivery.badge}</span>
          <h1 className="bp-subpage-title bp-dark-ink">{t.delivery.title}</h1>
          <p className="bp-subpage-subtitle bp-dark-ink-soft">
            {t.delivery.subtitle}
          </p>
        </div>
      </section>

      {/* Demo Notice */}
      <section className="bp-section bp-section-cream">
        <div className="bp-container">
          <div className="bp-demo-notice-box">
            <Info size={22} />
            <p>{t.delivery.demoNotice}</p>
          </div>

          {/* Delivery Conditions & Zones */}
          <div className="bp-delivery-info-grid">
            <div className="bp-info-tile tile-red">
              <Clock size={28} />
              <h3>{t.delivery.timeTitle}</h3>
              <p>{t.delivery.timeDesc}</p>
            </div>

            <div className="bp-info-tile tile-orange">
              <Truck size={28} />
              <h3>{t.delivery.costTitle}</h3>
              <p>{t.delivery.costDesc}</p>
            </div>

            <div className="bp-info-tile tile-green">
              <MapPin size={28} />
              <h3>{t.delivery.zonesTitle}</h3>
              <p>{t.delivery.zonesDesc}</p>
            </div>

            <div className="bp-info-tile tile-yellow">
              <ShieldCheck size={28} />
              <h3>{t.delivery.heatTitle}</h3>
              <p>{t.delivery.heatDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bp-section bp-section-peach">
        <div className="bp-container">
          <div className="bp-section-head">
            <span className="bp-kicker bp-kicker-red">
              {t.delivery.howKicker}
            </span>
            <h2 className="bp-section-title">{t.delivery.howTitle}</h2>
          </div>

          <div className="bp-steps-grid">
            {steps.map((step) => (
              <div key={step.num} className="bp-step-card">
                <div className="bp-step-top">
                  <span className={`bp-step-icon ${step.badgeClass}`}>
                    {step.icon}
                  </span>
                  <span className="bp-step-number">{step.num}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="bp-delivery-cta-box">
            <div>
              <h3>{t.delivery.ctaTitle}</h3>
              <p>{t.delivery.ctaDesc}</p>
            </div>
            <div className="bp-delivery-cta-actions">
              <Link to="/menu" className="bp-btn bp-btn-red">
                {t.home.exploreMenu}
              </Link>
              <a href="tel:+998905550199" className="bp-btn bp-btn-yellow">
                <Phone size={18} />
                <span>+998 (90) 555-01-99</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Delivery;