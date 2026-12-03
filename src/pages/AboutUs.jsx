import { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { AppContext, MENU_ITEMS } from '../App';
import FoodCard from '../components/FoodCard';

const CATEGORY_KEYS = ['All', 'Pizza', 'Pasta', 'Salads', 'Drinks', 'Desserts'];

function Menu() {
  const { lang, t } = useContext(AppContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubTag, setSelectedSubTag] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    const catParam = searchParams.get('category');
    const tagParam = searchParams.get('tag');

    if (catParam && CATEGORY_KEYS.includes(catParam)) {
      setSelectedCategory(catParam);
    } else if (!catParam) {
      setSelectedCategory('All');
    }

    setSelectedSubTag(tagParam || '');
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedSubTag('');
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedSubTag('');
    setSearchQuery('');
    setSortOrder('default');
    setSearchParams({});
  };

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;

    const matchesSubTag =
      !selectedSubTag || (item.tags && item.tags.includes(selectedSubTag));

    const itemName = (item.name[lang] || item.name.EN).toLowerCase();
    const itemDesc = (
      item.description[lang] || item.description.EN
    ).toLowerCase();
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query || itemName.includes(query) || itemDesc.includes(query);

    return matchesCategory && matchesSubTag && matchesSearch;
  }).sort((a, b) => {
    if (sortOrder === 'price-asc') return a.price - b.price;
    if (sortOrder === 'price-desc') return b.price - a.price;
    return a.id - b.id;
  });

  return (
    <div className="bp-page-enter">
      <section className="bp-subpage-hero bp-hero-orange">
        <div className="bp-container">
          <span className="bp-hero-pill">{t.menu.badge}</span>
          <h1 className="bp-subpage-title">{t.menu.title}</h1>
          <p className="bp-subpage-subtitle">{t.menu.subtitle}</p>
        </div>
      </section>

      <section className="bp-section bp-section-cream">
        <div className="bp-container">
          {/* Controls Bar */}
          <div className="bp-menu-toolbar">
            <div className="bp-category-tabs" role="tablist">
              {CATEGORY_KEYS.map((catKey) => (
                <button
                  key={catKey}
                  type="button"
                  className={`bp-tab-btn ${
                    selectedCategory === catKey && !selectedSubTag ? 'active' : ''
                  }`}
                  onClick={() => handleCategoryChange(catKey)}
                >
                  {t.menu.categories[catKey]}
                </button>
              ))}
            </div>

            <div className="bp-menu-inputs">
              <div className="bp-search-field">
                <Search size={18} />
                <input
                  type="text"
                  placeholder={t.menu.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="bp-sort-field">
                <SlidersHorizontal size={16} />
                <select
                  aria-label="Sort by price"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="default">{t.menu.sortDefault}</option>
                  <option value="price-asc">{t.menu.sortLowHigh}</option>
                  <option value="price-desc">{t.menu.sortHighLow}</option>
                </select>
              </div>
            </div>
          </div>

          {selectedSubTag && (
            <div className="bp-active-tag-bar">
              <span>
                {t.menu.activeFilter}: <strong>{selectedSubTag}</strong>
              </span>
              <button type="button" onClick={resetFilters}>
                ✕ {t.menu.clearFilter}
              </button>
            </div>
          )}

          <div className="bp-results-meta">
            <span>
              {t.menu.showingCount}: <strong>{filteredItems.length}</strong>
            </span>
          </div>

          {filteredItems.length > 0 ? (
            <div className="bp-menu-grid">
              {filteredItems.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="bp-empty-state">
              <h3>{t.menu.notFoundTitle}</h3>
              <p>{t.menu.notFoundDesc}</p>
              <button
                type="button"
                className="bp-btn bp-btn-red"
                onClick={resetFilters}
              >
                <RotateCcw size={17} />
                <span>{t.menu.resetBtn}</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Menu;