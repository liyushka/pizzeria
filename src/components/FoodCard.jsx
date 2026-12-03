import { useState, useContext } from 'react';
import { Heart, Star } from 'lucide-react';
import { AppContext } from '../App';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80';

function FoodCard({ item }) {
  const { favorites, toggleFavorite, lang, t } = useContext(AppContext);
  const [imgSrc, setImgSrc] = useState(item.image);

  const isFavorite = favorites.includes(item.id);
  const localizedTitle = item.name[lang] || item.name.EN;
  const localizedDesc = item.description[lang] || item.description.EN;
  const localizedCategory =
    t.menu.categories[item.category] || item.category;

  return (
    <article className="bp-food-card">
      <div className="bp-food-card-media">
        <img
          src={imgSrc}
          alt={localizedTitle}
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />
        <span className="bp-food-cat-badge">{localizedCategory}</span>
        <button
          type="button"
          className={`bp-card-heart-icon ${isFavorite ? 'active' : ''}`}
          onClick={() => toggleFavorite(item)}
          aria-label={isFavorite ? t.card.removeFav : t.card.addFav}
          title={isFavorite ? t.card.removeFav : t.card.addFav}
        >
          <Heart
            size={18}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="bp-food-card-body">
        <div className="bp-food-card-top">
          <h3 className="bp-food-card-title">{localizedTitle}</h3>
          <span className="bp-food-rating">
            <Star size={14} fill="currentColor" />
            <span>{item.rating}</span>
          </span>
        </div>

        <p className="bp-food-card-desc">{localizedDesc}</p>

        <div className="bp-food-card-footer">
          <span className="bp-food-price">${item.price.toFixed(2)}</span>
          <button
            type="button"
            className={`bp-fav-action-btn ${isFavorite ? 'is-saved' : ''}`}
            onClick={() => toggleFavorite(item)}
          >
            <Heart
              size={16}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
            <span>{isFavorite ? t.card.inFavorites : t.card.favoritesBtn}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;