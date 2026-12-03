import { useContext } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  Sparkles,
  Leaf,
  Clock,
  Award,
  ChefHat,
  Star,
  ArrowRight,
} from 'lucide-react';
import { AppContext, MENU_ITEMS } from '../App';
import FoodCard from '../components/FoodCard';

function Home() {
  const { t } = useContext(AppContext);

  const bestSellers = MENU_ITEMS.filter((item) =>
    [1, 2, 3, 4].includes(item.id)
  );

  const pizzaCategories = [
    {
      key: 'classic',
      tag: 'Classic Pizza',
      title: t.home.categories.classic,
      count: '4+ recipes',
      bgClass: 'cat-tomato',
      image:
        'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'cheese',
      tag: 'Cheese Pizza',
      title: t.home.categories.cheese,
      count: 'Extra Mozzarella',
      bgClass: 'cat-cheese',
      image:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'meat',
      tag: 'Meat Pizza',
      title: t.home.categories.meat,
      count: 'Rich & Savory',
      bgClass: 'cat-orange',
      image:
        'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'vegetarian',
      tag: 'Vegetarian Pizza',
      title: t.home.categories.vegetarian,
      count: 'Garden Fresh',
      bgClass: 'cat-basil',
      image:
        'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80',
    },
    {
      key: 'spicy',
      tag: 'Spicy Pizza',
      title: t.home.categories.spicy,
      count: 'Hot Calabrian',
      bgClass: 'cat-coral',
      image:
        'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const advantages = [
    {
      icon: <Leaf size={26} />,
      title: t.home.why.freshTitle,
      desc: t.home.why.freshDesc,
      accent: 'why-green',
    },
    {
      icon: <ChefHat size={26} />,
      title: t.home.why.doughTitle,
      desc: t.home.why.doughDesc,
      accent: 'why-yellow',
    },
    {
      icon: <Award size={26} />,
      title: t.home.why.recipeTitle,
      desc: t.home.why.recipeDesc,
      accent: 'why-red',
    },
    {
      icon: <Clock size={26} />,
      title: t.home.why.deliveryTitle,
      desc: t.home.why.deliveryDesc,
      accent: 'why-orange',
    },
  ];

  return (
    <div className="bp-page-enter">
      {/* 1. HERO SECTION */}
      <section className="bp-hero">
        <div className="bp-hero-decor-circle bp-decor-yellow" />
        <div className="bp-hero-decor-circle bp-decor-green" />

        <div className="bp-container bp-hero-grid">
          <div className="bp-hero-content">
            <div className="bp-hero-pill">
              <Flame size={16} />
              <span>{t.home.heroBadge}</span>
            </div>

            <h1 className="bp-hero-title">{t.home.heroTitle}</h1>
            <p className="bp-hero-subtitle">{t.home.heroSubtitle}</p>

            <div className="bp-hero-btns">
              <Link to="/menu" className="bp-btn bp-btn-yellow">
                <span>{t.home.orderNow}</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/menu" className="bp-btn bp-btn-outline-light">
                {t.home.exploreMenu}
              </Link>
            </div>

            <div className="bp-hero-stats">
              <div className="bp-hero-stat-pill">
                <strong>450°C</strong>
                <span>{t.home.woodFired}</span>
              </div>
              <div className="bp-hero-stat-pill">
                <strong>30 min</strong>
                <span>{t.home.expressDelivery}</span>
              </div>
              <div className="bp-hero-stat-pill">
                <strong>100%</strong>
                <span>{t.home.handmadeDough}</span>
              </div>
            </div>
          </div>

          <div className="bp-hero-visual">
            <div className="bp-hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85"
                alt="Freshly baked Italian pizza"
              />
              <div className="bp-hero-sticker">
                <Sparkles size={18} />
                <span>{t.home.hotSticker}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES */}
      <section className="bp-section bp-section-cream">
        <div className="bp-container">
          <div className="bp-section-head">
            <span className="bp-kicker bp-kicker-orange">
              {t.home.categoriesKicker}
            </span>
            <h2 className="bp-section-title">{t.home.categoriesTitle}</h2>
          </div>

          <div className="bp-categories-grid">
            {pizzaCategories.map((cat) => (
              <Link
                key={cat.key}
                to={`/menu?category=Pizza&tag=${encodeURIComponent(cat.tag)}`}
                className={`bp-category-card ${cat.bgClass}`}
              >
                <div className="bp-category-img">
                  <img src={cat.image} alt={cat.title} loading="lazy" />
                </div>
                <div className="bp-category-info">
                  <h3>{cat.title}</h3>
                  <span>{cat.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BEST SELLERS */}
      <section className="bp-section bp-section-peach">
        <div className="bp-container">
          <div className="bp-section-head-row">
            <div>
              <span className="bp-kicker bp-kicker-red">
                {t.home.bestSellersKicker}
              </span>
              <h2 className="bp-section-title">{t.home.bestSellersTitle}</h2>
            </div>
            <Link to="/menu" className="bp-btn bp-btn-red">
              {t.home.viewFullMenu}
            </Link>
          </div>

          <div className="bp-cards-grid-4">
            {bestSellers.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bp-section bp-section-basil">
        <div className="bp-container">
          <div className="bp-section-head">
            <span className="bp-kicker bp-kicker-yellow">
              {t.home.whyKicker}
            </span>
            <h2 className="bp-section-title bp-title-light">
              {t.home.whyTitle}
            </h2>
          </div>

          <div className="bp-why-grid">
            {advantages.map((adv) => (
              <div key={adv.title} className="bp-why-card">
                <div className={`bp-why-icon ${adv.accent}`}>{adv.icon}</div>
                <h3>{adv.title}</h3>
                <p>{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SPECIAL OFFER */}
      <section className="bp-section bp-section-cream">
        <div className="bp-container">
          <div className="bp-promo-banner">
            <div className="bp-promo-text">
              <span className="bp-promo-badge">{t.home.promoBadge}</span>
              <h2>{t.home.promoTitle}</h2>
              <p>{t.home.promoDesc}</p>
              <Link to="/menu" className="bp-btn bp-btn-red">
                <span>{t.home.orderNow}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="bp-promo-img">
              <img
                src="https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80"
                alt="Pepperoni Pizza Offer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS (DEMO) */}
      <section className="bp-section bp-section-peach">
        <div className="bp-container">
          <div className="bp-section-head">
            <span className="bp-kicker bp-kicker-green">
              {t.home.testimonialsKicker}
            </span>
            <h2 className="bp-section-title">{t.home.testimonialsTitle}</h2>
            <p className="bp-demo-note">{t.home.testimonialsDemoNote}</p>
          </div>

          <div className="bp-testimonials-grid">
            {t.home.reviews.map((rev) => (
              <div key={rev.name} className="bp-review-card">
                <div className="bp-review-stars">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="bp-review-text">“{rev.comment}”</p>
                <div className="bp-review-author">
                  <span className="bp-review-avatar">
                    {rev.name.charAt(0)}
                  </span>
                  <div>
                    <strong>{rev.name}</strong>
                    <span>{rev.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;