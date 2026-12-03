import { createContext, useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Heart, X, Trash2 } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import AboutUs from './pages/AboutUs';
import Delivery from './pages/Delivery';
import Contact from './pages/Contact';
import './App.css';

export const AppContext = createContext();

export const MENU_ITEMS = [
  {
    id: 1,
    category: 'Pizza',
    tags: ['Classic Pizza', 'Cheese Pizza', 'Vegetarian Pizza'],
    price: 12.99,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Margherita',
      RU: 'Маргарита',
      UZ: 'Margarita',
      IT: 'Margherita',
    },
    description: {
      EN: 'San Marzano tomato sauce, fresh fior di latte mozzarella, sweet basil leaves, extra virgin olive oil.',
      RU: 'Соус из томатов Сан-Марцано, свежая моцарелла фьор-ди-латте, сладкий базилик и оливковое масло.',
      UZ: 'San-Marzano pomidor sousi, yangi motsarella pishlog‘i, rayhon barglari va zaytun moyi.',
      IT: 'Salsa di pomodoro San Marzano, mozzarella fior di latte fresca, basilico dolce e olio extravergine.',
    },
  },
  {
    id: 2,
    category: 'Pizza',
    tags: ['Classic Pizza', 'Meat Pizza', 'Spicy Pizza'],
    price: 14.99,
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Pepperoni',
      RU: 'Пепперони',
      UZ: 'Pepperoni',
      IT: 'Pepperoni Classica',
    },
    description: {
      EN: 'Crispy Italian pepperoni slices, melted mozzarella, signature crushed tomato sauce, oregano.',
      RU: 'Хрустящие ломтики итальянской пепперони, тягучая моцарелла, фирменный томатный соус и орегано.',
      UZ: 'Qarsildoq italyan pepperoni bo‘laklari, eritilgan motsarella, maxsus pomidor sousi va oregano.',
      IT: 'Fette croccanti di salame piccante, mozzarella filante, salsa di pomodoro e origano.',
    },
  },
  {
    id: 3,
    category: 'Pizza',
    tags: ['Cheese Pizza', 'Vegetarian Pizza'],
    price: 15.49,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Four Cheese',
      RU: 'Четыре Сыра',
      UZ: 'To‘rt Pishloq',
      IT: 'Quattro Formaggi',
    },
    description: {
      EN: 'Rich harmony of Mozzarella, Gorgonzola Dolce, aged Parmigiano-Reggiano, and creamy Fontina.',
      RU: 'Насыщенная гармония моцареллы, нежной горгонзолы, выдержанного пармезана и сливочной фонтины.',
      UZ: 'Motsarella, gorgonzola, parmezan va qaymoqli fontina pishloqlarining boy uyg‘unligi.',
      IT: 'Armonia ricca di Mozzarella, Gorgonzola Dolce, Parmigiano-Reggiano e Fontina cremosa.',
    },
  },
  {
    id: 4,
    category: 'Pizza',
    tags: ['Meat Pizza'],
    price: 15.99,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'BBQ Chicken',
      RU: 'Барбекю с курицей',
      UZ: 'BBQ Tovuqli',
      IT: 'Pollo BBQ',
    },
    description: {
      EN: 'Wood-roasted chicken breast, smoky BBQ glaze, red onion rings, smoked gouda and mozzarella.',
      RU: 'Запечённое куриное филе, дымный соус барбекю, красный лук, копчёная гауда и моцарелла.',
      UZ: 'Pechda pishirilgan tovuq filesi, tutunli BBQ sousi, qizil piyoz, gauda va motsarella.',
      IT: 'Petto di pollo arrosto, salsa barbecue affumicata, cipolla rossa, gouda e mozzarella.',
    },
  },
  {
    id: 5,
    category: 'Pizza',
    tags: ['Meat Pizza'],
    price: 14.49,
    rating: '4.7',
    image:
      'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Hawaiian',
      RU: 'Гавайская',
      UZ: 'Gavayi',
      IT: 'Hawaiana',
    },
    description: {
      EN: 'Tender Italian ham, caramelized golden pineapple chunks, mozzarella, and sweet tomato sauce.',
      RU: 'Нежная итальянская ветчина, карамелизированные кусочки ананаса, моцарелла и томатный соус.',
      UZ: 'Mayin italyan vetchinasi, oltinrang ananas bo‘laklari, motsarella va pomidor sousi.',
      IT: 'Prosciutto cotto italiano, ananas dorato caramellato, mozzarella e salsa di pomodoro.',
    },
  },
  {
    id: 6,
    category: 'Pizza',
    tags: ['Classic Pizza', 'Vegetarian Pizza'],
    price: 13.99,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Neapolitan',
      RU: 'Неаполитанская',
      UZ: 'Neapolitan',
      IT: 'Napoletana',
    },
    description: {
      EN: 'Airy blistered crust, crushed Vesuvio tomatoes, buffalo mozzarella, capers, and black olives.',
      RU: 'Воздушные леопардовые бортики, томаты Везувио, моцарелла буффало, каперсы и маслины.',
      UZ: 'Yumshoq qirrali xamir, Vezuvio pomidorlari, buffala motsarellasi, kapers va qora zaytun.',
      IT: 'Crosta soffice e alveolata, pomodori del Vesuvio, mozzarella di bufala, capperi e olive.',
    },
  },
  {
    id: 7,
    category: 'Pizza',
    tags: ['Cheese Pizza', 'Meat Pizza'],
    price: 15.49,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Carbonara Pizza',
      RU: 'Пицца Карбонара',
      UZ: 'Karbonara Pitsa',
      IT: 'Pizza Carbonara',
    },
    description: {
      EN: 'Velvety parmesan cream base, crispy pancetta, pecorino romano, black pepper, and mozzarella.',
      RU: 'Бархатный сливочно-сырный соус, хрустящая панчетта, пекорино романо, чёрный перец и моцарелла.',
      UZ: 'Qaymoqli parmezan asosi, qarsildoq panchetta, pekorino romano, qora murch va motsarella.',
      IT: 'Base cremosa al parmigiano, pancetta croccante, pecorino romano, pepe nero e mozzarella.',
    },
  },
  {
    id: 8,
    category: 'Pizza',
    tags: ['Vegetarian Pizza'],
    price: 13.99,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Vegetarian Pizza',
      RU: 'Вегетарианская',
      UZ: 'Sabzavotli Pitsa',
      IT: 'Vegetariana',
    },
    description: {
      EN: 'Grilled zucchini, sweet bell peppers, cherry tomatoes, red onion, olives, and fresh basil.',
      RU: 'Цукини гриль, сладкий болгарский перец, томаты черри, красный лук, оливки и свежий базилик.',
      UZ: 'Grilda pishgan qovoqcha, shirin bulg‘or qalampiri, cherri pomidorlari, zaytun va rayhon.',
      IT: 'Zucchine grigliate, peperoni dolci, pomodorini, cipolla rossa, olive e basilico fresco.',
    },
  },
  {
    id: 9,
    category: 'Pizza',
    tags: ['Spicy Pizza', 'Meat Pizza'],
    price: 15.29,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Diavola',
      RU: 'Дьявола',
      UZ: 'Diavola',
      IT: 'Diavola',
    },
    description: {
      EN: 'Fiery Calabrian chili oil, spicy ventricina salami, red jalapenos, mozzarella, and tomato sauce.',
      RU: 'Острое калабрийское масло чили, пикантная салями вентричина, халапеньо и моцарелла.',
      UZ: 'O‘tkir Kalabriya chili moyi, achchiq salami, xalapenyo qalampiri va motsarella.',
      IT: 'Olio piccante calabrese, salame ventricina piccante, peperoncino e mozzarella.',
    },
  },
  {
    id: 10,
    category: 'Pizza',
    tags: ['Classic Pizza', 'Meat Pizza'],
    price: 16.49,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Prosciutto',
      RU: 'Прошутто и Руккола',
      UZ: 'Proshutto va Rukkola',
      IT: 'Prosciutto e Rucola',
    },
    description: {
      EN: 'Thinly sliced Prosciutto di Parma, wild peppery arugula, shaved parmesan, and cherry tomatoes.',
      RU: 'Тончайшие ломтики прошутто ди Парма, свежая руккола, лепестки пармезана и томаты черри.',
      UZ: 'Yupqa kesilgan Proshutto di Parma, yangi rukkola barglari, parmezan va cherri pomidorlari.',
      IT: 'Prosciutto di Parma stagionato, rucola selvatica fresca, scaglie di parmigiano e pomodorini.',
    },
  },
  {
    id: 11,
    category: 'Pizza',
    tags: ['Vegetarian Pizza', 'Cheese Pizza'],
    price: 14.29,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Mushroom Pizza',
      RU: 'Грибная Пицца',
      UZ: 'Qo‘ziqorinli Pitsa',
      IT: 'Funghi e Mozzarella',
    },
    description: {
      EN: 'Roasted cremini and portobello mushrooms, garlic herb butter, thyme, and melted mozzarella.',
      RU: 'Обжаренные шампиньоны и портобелло, чесночное масло с травами, тимьян и моцарелла.',
      UZ: 'Qovurilgan qo‘ziqorinlar, sarimsoqli ko‘kat moyi, timyan va eritilgan motsarella.',
      IT: 'Funghi cremini e portobello arrosto, burro alle erbe, timo fresco e mozzarella.',
    },
  },
  {
    id: 12,
    category: 'Pizza',
    tags: ['Classic Pizza'],
    price: 17.99,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Seafood Pizza',
      RU: 'Морская Пицца',
      UZ: 'Dengiz Mahsulotlari Pitsasi',
      IT: 'Frutti di Mare',
    },
    description: {
      EN: 'Juicy king prawns, tender calamari, garlic lemon olive oil, parsley, and light mozzarella.',
      RU: 'Сочные королевские креветки, нежные кальмары, лимонно-чесночное масло, петрушка и моцарелла.',
      UZ: 'Qirollik krevetkalari, mayin kalmarlar, limon-sarimsoqli zaytun moyi va motsarella.',
      IT: 'Gamberoni succosi, calamari teneri, olio all’aglio e limone, prezzemolo e mozzarella.',
    },
  },
  {
    id: 13,
    category: 'Pizza',
    tags: ['Classic Pizza', 'Meat Pizza', 'Cheese Pizza'],
    price: 14.99,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Calzone',
      RU: 'Кальцоне',
      UZ: 'Kaltsone',
      IT: 'Calzone Napoletano',
    },
    description: {
      EN: 'Folded golden pizza pocket stuffed with creamy ricotta, mozzarella, Italian ham, and marinara.',
      RU: 'Закрытая золотистая пицца с нежной рикоттой, моцареллой, ветчиной и тёплым соусом маринара.',
      UZ: 'Ichiga rikotta, motsarella, vetchina va marinara sousi solingan yopiq italyan pitsasi.',
      IT: 'Mezzaluna dorata ripiena di ricotta cremosa, mozzarella, prosciutto cotto e marinara.',
    },
  },
  {
    id: 14,
    category: 'Pizza',
    tags: ['Meat Pizza'],
    price: 16.99,
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Meat Lovers',
      RU: 'Мясное Ассорти',
      UZ: 'Go‘shtli Assorti',
      IT: 'Carne Mista',
    },
    description: {
      EN: 'Generous trio of pepperoni, spiced beef meatballs, smoky bacon, mozzarella, and rich tomato sauce.',
      RU: 'Щедрое трио из пепперони, пряных говяжьих фрикаделек, копчёного бекона и моцареллы.',
      UZ: 'Pepperoni, ziravorli mol go‘shti frikadelkalari, dudlangan bekon va motsarella uyg‘unligi.',
      IT: 'Tris generoso di salame piccante, polpettine di manzo speziate, pancetta affumicata e mozzarella.',
    },
  },
  {
    id: 15,
    category: 'Pizza',
    tags: ['Spicy Pizza', 'Meat Pizza'],
    price: 15.49,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Spicy Salami',
      RU: 'Острая Салями',
      UZ: 'Achchiq Salami',
      IT: 'Salame Piccante',
    },
    description: {
      EN: 'Aged spicy salami, pickled chili peppers, red onion, smoked provolone, and San Marzano sauce.',
      RU: 'Выдержанная острая салями, маринованный перчик чили, красный лук, проволоне и томатный соус.',
      UZ: 'Achchiq salami, marinadlangan chili qalampiri, qizil piyoz, provolone va pomidor sousi.',
      IT: 'Salame piccante stagionato, peperoncini marinati, cipolla rossa, provolone e pomodoro.',
    },
  },
  {
    id: 16,
    category: 'Pizza',
    tags: ['Cheese Pizza', 'Vegetarian Pizza'],
    price: 17.49,
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Truffle Pizza',
      RU: 'Трюфельная Пицца',
      UZ: 'Tryufelli Pitsa',
      IT: 'Pizza al Tartufo',
    },
    description: {
      EN: 'Black Umbrian truffle cream, wild mushrooms, fior di latte mozzarella, and aged parmesan.',
      RU: 'Крем из чёрного умбрийского трюфеля, лесные грибы, моцарелла фьор-ди-латте и пармезан.',
      UZ: 'Qora Umbriya tryufel kremi, o‘rmon qo‘ziqorinlari, motsarella va parmezan pishlog‘i.',
      IT: 'Crema di tartufo nero umbro, funghi misti, mozzarella fior di latte e parmigiano.',
    },
  },
  {
    id: 17,
    category: 'Pasta',
    tags: [],
    price: 13.49,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Tagliatelle Pomodoro & Basil',
      RU: 'Тальятелле Помодоро',
      UZ: 'Talyatelle Pomodoro',
      IT: 'Tagliatelle al Pomodoro',
    },
    description: {
      EN: 'Fresh handmade egg pasta tossed in slow-simmered cherry tomato sauce, garlic, and basil.',
      RU: 'Домашняя яичная паста в соусе из сладких томатов черри, чеснока и свежего базилика.',
      UZ: 'Uyda tayyorlangan tuxumli pasta, cherri pomidor sousi, sarimsoq va yangi rayhon bilan.',
      IT: 'Pasta fresca all’uovo fatta a mano con salsa di pomodorini ciliegino, aglio e basilico.',
    },
  },
  {
    id: 18,
    category: 'Salads',
    tags: [],
    price: 10.99,
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Caprese & Pesto Salad',
      RU: 'Салат Капрезе с Песто',
      UZ: 'Kapreze va Pesto Salati',
      IT: 'Insalata Caprese al Pesto',
    },
    description: {
      EN: 'Vine-ripened heirloom tomatoes, creamy burrata mozzarella, pine nuts, and green basil pesto.',
      RU: 'Спелые розовые томаты, нежная моцарелла, кедровые орешки и ароматный соус песто.',
      UZ: 'Pishgan pomidorlar, mayin motsarella, kedr yong‘oqlari va xushbo‘y pesto sousi.',
      IT: 'Pomodori maturi, mozzarella cremosa, pinoli tostati e pesto fresco al basilico.',
    },
  },
  {
    id: 19,
    category: 'Drinks',
    tags: [],
    price: 5.49,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Sicilian Blood Orange Lemonade',
      RU: 'Сицилийский Лимонад',
      UZ: 'Sitsiliya Limonadi',
      IT: 'Limonata Siciliana',
    },
    description: {
      EN: 'Sparkling chilled lemonade made with Sicilian blood oranges, fresh mint, and cane sugar.',
      RU: 'Освежающий домашний лимонад из сицилийских красных апельсинов, свежей мяты и тростникового сахара.',
      UZ: 'Sitsiliya qizil apelsinlari, yangi yalpiz va shakarqamishdan tayyorlangan salqin limonad.',
      IT: 'Limonata frizzante con arance rosse di Sicilia, menta fresca e zucchero di canna.',
    },
  },
  {
    id: 20,
    category: 'Desserts',
    tags: [],
    price: 7.99,
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    name: {
      EN: 'Classic Tiramisu',
      RU: 'Классический Тирамису',
      UZ: 'Klassik Tiramisu',
      IT: 'Tiramisù Classico',
    },
    description: {
      EN: 'Espresso-soaked savoiardi biscuits layered with whipped mascarpone cream and dark cocoa.',
      RU: 'Печенье савоярди, пропитанное итальянским эспрессо, с нежным кремом маскарпоне и какао.',
      UZ: 'Italyan espressosiga botirilgan savoyardi pechenyesi, maskarpone kremi va kakao bilan.',
      IT: 'Savoiardi inzuppati nel caffè espresso con crema soffice al mascarpone e cacao amaro.',
    },
  },
];

const TRANSLATIONS = {
  EN: {
    nav: {
      home: 'Home',
      menu: 'Menu',
      about: 'About Us',
      delivery: 'Delivery',
      contact: 'Contact',
    },
    card: {
      favoritesBtn: 'Favorites',
      inFavorites: 'Saved',
      addFav: 'Add to Favorites',
      removeFav: 'Remove from Favorites',
    },
    favorites: {
      title: 'Your Favorites',
      empty: 'No favorites yet. Add your favorite pizza!',
      addedToast: 'added to favorites!',
      removedToast: 'removed from favorites',
      clearAll: 'Clear Favorites',
      browseMenu: 'Explore Menu',
    },
    home: {
      heroBadge: 'Authentic Wood-Fired Pizzeria',
      heroTitle: 'Taste The Real Italy!',
      heroSubtitle: 'Freshly baked pizza, made with love.',
      orderNow: 'Order Now',
      exploreMenu: 'Explore Menu',
      woodFired: 'Stone Oven',
      expressDelivery: 'Fast Delivery',
      handmadeDough: 'Handmade Dough',
      hotSticker: 'Hot & Crispy!',
      categoriesKicker: 'Pick Your Craving',
      categoriesTitle: 'Pizza Categories',
      categories: {
        classic: 'Classic Pizza',
        cheese: 'Cheese Pizza',
        meat: 'Meat Pizza',
        vegetarian: 'Vegetarian Pizza',
        spicy: 'Spicy Pizza',
      },
      bestSellersKicker: 'Customer Favorites',
      bestSellersTitle: 'Best Sellers',
      viewFullMenu: 'View Full Menu',
      whyKicker: 'The Bella Standard',
      whyTitle: 'Why Choose Us?',
      why: {
        freshTitle: 'Fresh Ingredients',
        freshDesc:
          'Sun-ripened San Marzano tomatoes, farm mozzarella, and fragrant garden basil delivered daily.',
        doughTitle: 'Handmade Dough',
        doughDesc:
          'Cold-fermented for 48 hours for an airy, light, and irresistibly crispy crust.',
        recipeTitle: 'Authentic Italian Recipe',
        recipeDesc:
          'Traditional Neapolitan baking techniques passed down through generations of pizzaiolos.',
        deliveryTitle: 'Fast Delivery',
        deliveryDesc:
          'Insulated thermal bags keep your pizza piping hot right to your doorstep.',
      },
      promoBadge: 'Limited Summer Offer',
      promoTitle: 'Pizza Time! Get 20% OFF Your First Order!',
      promoDesc:
        'Celebrate Italian summer flavors with hand-stretched dough, melted cheese, and juicy toppings.',
      testimonialsKicker: 'Guest Impressions',
      testimonialsTitle: 'What Pizza Lovers Say',
      testimonialsDemoNote:
        'Sample customer reviews shown for demonstration purposes.',
      reviews: [
        {
          name: 'Sofia R.',
          role: 'Pizza Enthusiast (Demo)',
          comment:
            'The crust on the Margherita is light, airy, and blistered to perfection. Tastes just like Naples!',
        },
        {
          name: 'Timur K.',
          role: 'Regular Guest (Demo)',
          comment:
            'Four Cheese and Pepperoni arrived steaming hot. You can really taste the quality of the mozzarella.',
        },
        {
          name: 'Elena M.',
          role: 'Food Blogger (Demo)',
          comment:
            'Bright atmosphere, generous toppings, and the Sicilian lemonade pairs wonderfully with Diavola!',
        },
      ],
    },
    menu: {
      badge: '16 Signature Pizzas & More',
      title: 'Our Delicious Menu',
      subtitle:
        'Explore freshly baked artisan pizzas, handmade pasta, crisp salads, and Italian desserts.',
      categories: {
        All: 'All',
        Pizza: 'Pizza',
        Pasta: 'Pasta',
        Salads: 'Salads',
        Drinks: 'Drinks',
        Desserts: 'Desserts',
      },
      searchPlaceholder: 'Search pizza, pasta, ingredients...',
      sortDefault: 'Sort: Featured',
      sortLowHigh: 'Price: Low to High',
      sortHighLow: 'Price: High to Low',
      activeFilter: 'Filtered by',
      clearFilter: 'Clear filter',
      showingCount: 'Dishes shown',
      notFoundTitle: 'No dishes matched your search',
      notFoundDesc: 'Try a different keyword or reset the category filter.',
      resetBtn: 'Reset Filters',
    },
    about: {
      badge: 'Tradition & Passion',
      title: 'Our Italian Story',
      subtitle:
        'How a love for sunlit Italian street food and slow-fermented dough became BELLA PIZZA.',
      storyKicker: 'Since Day One',
      storyTitle: 'Born From Real Italian Traditions',
      storyText1:
        'BELLA PIZZA started with a simple dream: to bring the warmth, colors, and unmistakable aroma of a bustling Italian neighborhood pizzeria to every table.',
      storyText2:
        'Every morning begins with mixing high-protein flour, pure water, sea salt, and natural starter—giving our dough 48 hours to rest before meeting the 450°C stone hearth.',
      philosophyTitle: 'Our Philosophy',
      philosophyText:
        'Great pizza needs no shortcuts. Simple, honest ingredients combined with patience and joy create unforgettable moments around the table.',
      ingredientsKicker: 'Farm to Oven',
      ingredientsTitle: 'Fresh Ingredients Every Day',
      ingredientsText:
        'We partner with trusted local growers and Italian producers so every slice bursts with natural flavor.',
      ingredientPoints: [
        'Crushed San Marzano style plum tomatoes with zero added sugar',
        '100% pure fior di latte mozzarella melted to golden perfection',
        'Cold-pressed extra virgin olive oil & freshly picked sweet basil',
        '48-hour cold-fermented dough for easy digestion and crunch',
      ],
      kitchenKicker: 'Behind The Counter',
      kitchenTitle: 'Our Kitchen',
      kitchenCard1Title: '450°C Stone Oven',
      kitchenCard1Desc:
        'Bakes each pizza in 90 seconds, locking moisture inside while crisping the crust.',
      kitchenCard2Title: 'Sunny Dining Room',
      kitchenCard2Desc:
        'A vibrant, welcoming space inspired by Amalfi summers and family gatherings.',
      kitchenCard3Title: 'Hand-Stretched Craft',
      kitchenCard3Desc:
        'Never rolled by machine—every dough ball is shaped gently by hand.',
      valuesKicker: 'What Drives Us',
      valuesTitle: 'Our Values',
      values: {
        qualityTitle: 'Quality',
        qualityDesc:
          'Uncompromising standards from flour selection to the final basil leaf.',
        traditionTitle: 'Tradition',
        traditionDesc:
          'Respecting authentic Italian culinary heritage in every recipe.',
        passionTitle: 'Passion',
        passionDesc:
          'Every pizza is crafted with genuine enthusiasm and pride.',
        hospitalityTitle: 'Hospitality',
        hospitalityDesc:
          'Treating every guest like family from the very first greeting.',
      },
      loveTitle: 'Why People Love Us',
      loveDesc:
        'Generous toppings, sunny flavors, and consistent quality that make every meal feel like an Italian holiday.',
    },
    delivery: {
      badge: 'Express Thermal Delivery',
      title: 'Hot Pizza, Fast Delivery!',
      subtitle:
        'From our stone oven straight to your table—crisp, fragrant, and steaming hot.',
      demoNotice:
        'Demo Notice: This website showcases a restaurant interface. Online checkout and payment processing are not active in this demo version.',
      timeTitle: '30–45 Minutes',
      timeDesc:
        'Average delivery window across central city districts during daily operating hours.',
      costTitle: 'Free Over $25',
      costDesc:
        'Orders under $25 have a flat $3.00 courier fee. Free delivery on all orders from $25!',
      zonesTitle: '4 Delivery Zones',
      zonesDesc:
        'Covering City Center, Mirabad, Chilanzar, and Yunusabad neighborhoods.',
      heatTitle: 'Thermal Box Guarantee',
      heatDesc:
        'Ventilated Italian pizza boxes inside insulated bags prevent steam sogginess.',
      howKicker: '4 Simple Steps',
      howTitle: 'How It Works',
      steps: {
        s1Title: 'Choose Your Pizza',
        s1Desc:
          'Browse our 16 signature pizzas, pastas, and drinks and save your favorites.',
        s2Title: 'Place Your Order',
        s2Desc:
          'Select your dishes and confirm your delivery address via phone or counter.',
        s3Title: 'We Prepare Your Pizza',
        s3Desc:
          'Our pizzaiolos hand-stretch your dough and bake it fresh at 450°C.',
        s4Title: 'Enjoy Your Meal!',
        s4Desc:
          'Receive your hot, cheesy pizza right at your door and share the joy.',
      },
      ctaTitle: 'Hungry Already?',
      ctaDesc:
        'Check out our full menu and pick your favorite Italian classics today.',
    },
    contact: {
      badge: 'We Would Love To Hear From You',
      title: "Let's Talk Pizza!",
      subtitle:
        'Questions about ingredients, group orders, or feedback? Send us a message anytime.',
      infoKicker: 'Visit Or Reach Out',
      infoTitle: 'Restaurant Information',
      demoDisclaimer:
        'Note: Contact details below are sample demonstration data for this portfolio project.',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      formTitle: 'Send Us a Message',
      formDemoNote:
        'Interactive demo form: validates inputs locally without sending data to an external server.',
      fullName: 'Full Name',
      namePlaceholder: 'Enter your full name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      messagePlaceholder: 'Write your message or pizza question here...',
      sendBtn: 'Send Message',
      errorRequired: 'Please fill in all required fields (Full Name, Email, Message).',
      errorEmail: 'Please enter a valid email address.',
      successMessage:
        'Thank you! Your message has been validated and recorded in this demo preview.',
    },
    footer: {
      tagline:
        'Authentic Italian pizzeria serving hand-stretched wood-fired pizzas, fresh ingredients, and sunny Mediterranean hospitality.',
      navigation: 'Navigation',
      hoursTitle: 'Opening Hours',
      weekdays: 'Mon – Fri: 10:00 – 23:00',
      weekends: 'Sat – Sun: 11:00 – 00:00',
      contactsTitle: 'Contacts (Demo)',
      address: '24 Amir Temur Avenue, Tashkent (Sample Address)',
      rights: 'All rights reserved.',
    },
    notFound: {
      title: 'Oops! This slice is missing (404)',
      desc: 'The page you are looking for does not exist.',
      backHome: 'Back to Home',
    },
  },

  RU: {
    nav: {
      home: 'Главная',
      menu: 'Меню',
      about: 'О нас',
      delivery: 'Доставка',
      contact: 'Контакты',
    },
    card: {
      favoritesBtn: 'В избранное',
      inFavorites: 'В избранном',
      addFav: 'Добавить в избранное',
      removeFav: 'Удалить из избранного',
    },
    favorites: {
      title: 'Избранное',
      empty: 'No favorites yet. Add your favorite pizza!',
      addedToast: 'добавлено в избранное!',
      removedToast: 'удалено из избранного',
      clearAll: 'Очистить список',
      browseMenu: 'Перейти в меню',
    },
    home: {
      heroBadge: 'Настоящая итальянская пиццерия',
      heroTitle: 'Taste The Real Italy!',
      heroSubtitle: 'Свежеиспечённая пицца, приготовленная с любовью.',
      orderNow: 'Заказать сейчас',
      exploreMenu: 'Открыть меню',
      woodFired: 'Печь на камне',
      expressDelivery: 'Быстрая доставка',
      handmadeDough: 'Ручное тесто',
      hotSticker: 'С пылу с жару!',
      categoriesKicker: 'Выберите настроение',
      categoriesTitle: 'Категории пиццы',
      categories: {
        classic: 'Классическая пицца',
        cheese: 'Сырная пицца',
        meat: 'Мясная пицца',
        vegetarian: 'Вегетарианская пицца',
        spicy: 'Острая пицца',
      },
      bestSellersKicker: 'Выбор гостей',
      bestSellersTitle: 'Хиты продаж',
      viewFullMenu: 'Всё меню',
      whyKicker: 'Стандарты Bella Pizza',
      whyTitle: 'Почему выбирают нас?',
      why: {
        freshTitle: 'Свежие ингредиенты',
        freshDesc:
          'Спелые томаты Сан-Марцано, фермерская моцарелла и ароматный зелёный базилик каждый день.',
        doughTitle: 'Тесто ручной работы',
        doughDesc:
          'Холодная ферментация 48 часов делает бортики воздушными и невероятно хрустящими.',
        recipeTitle: 'Аутентичный рецепт',
        recipeDesc:
          'Классические неаполитанские традиции выпечки, проверенные поколениями пиццайоло.',
        deliveryTitle: 'Быстрая доставка',
        deliveryDesc:
          'Термосумки сохраняют пиццу обжигающе горячей прямо до двери вашего дома.',
      },
      promoBadge: 'Горячее предложение',
      promoTitle: 'Pizza Time! Скидка 20% на первый заказ!',
      promoDesc:
        'Почувствуйте вкус итальянского лета: воздушное тесто, тягучий сыр и сочные начинки.',
      testimonialsKicker: 'Впечатления гостей',
      testimonialsTitle: 'Отзывы любителей пиццы',
      testimonialsDemoNote:
        'Демонстрационные отзывы показаны в качестве примера интерфейса.',
      reviews: [
        {
          name: 'София Р.',
          role: 'Любитель пиццы (Демо)',
          comment:
            'Тесто у Маргариты воздушное, с румяными пузырьками — вкус точно как в Неаполе!',
        },
        {
          name: 'Тимур К.',
          role: 'Постоянный гость (Демо)',
          comment:
            'Четыре Сыра и Пепперони приехали горячими. Сразу чувствуется качество моцареллы.',
        },
        {
          name: 'Елена М.',
          role: 'Фуд-блогер (Демо)',
          comment:
            'Яркая атмосфера, щедрые начинки, а сицилийский лимонад идеально сочетается с Дьяволой!',
        },
      ],
    },
    menu: {
      badge: '16 фирменных пицц и закуски',
      title: 'Our Delicious Menu',
      subtitle:
        'Выберите свежеиспечённую пиццу на тонком тесте, домашнюю пасту, салаты и десерты.',
      categories: {
        All: 'Все',
        Pizza: 'Пицца',
        Pasta: 'Паста',
        Salads: 'Салаты',
        Drinks: 'Напитки',
        Desserts: 'Десерты',
      },
      searchPlaceholder: 'Поиск по названию или ингредиентам...',
      sortDefault: 'Сортировка: По умолчанию',
      sortLowHigh: 'Цена: по возрастанию',
      sortHighLow: 'Цена: по убыванию',
      activeFilter: 'Фильтр',
      clearFilter: 'Сбросить',
      showingCount: 'Найдено блюд',
      notFoundTitle: 'Блюда по вашему запросу не найдены',
      notFoundDesc: 'Попробуйте другое слово или сбросьте фильтр категорий.',
      resetBtn: 'Сбросить фильтры',
    },
    about: {
      badge: 'Традиции и страсть',
      title: 'Our Italian Story',
      subtitle:
        'Как любовь к солнечному итальянскому стрит-фуду и ремесленному тесту превратилась в BELLA PIZZA.',
      storyKicker: 'С первого дня',
      storyTitle: 'Рождённая из традиций Италии',
      storyText1:
        'BELLA PIZZA началась с простой мечты — перенести тепло, яркие краски и неповторимый аромат настоящей итальянской пиццерии за каждый стол.',
      storyText2:
        'Каждое утро мы замешиваем муку высшего сорта, чистую воду, морскую соль и закваску, давая тесту созреть 48 часов перед выпечкой при 450°C.',
      philosophyTitle: 'Наша философия',
      philosophyText:
        'Настоящая пицца не терпит компромиссов. Честные свежие продукты, терпение и любовь к делу рождают вкус, который объединяет близких.',
      ingredientsKicker: 'От фермы до печи',
      ingredientsTitle: 'Свежие продукты каждый день',
      ingredientsText:
        'Мы сотрудничаем с проверенными фермерами и итальянскими поставщиками ради идеального вкуса каждого кусочка.',
      ingredientPoints: [
        'Протёртые томаты Сан-Марцано без добавления сахара',
        '100% натуральная моцарелла фьор-ди-латте',
        'Оливковое масло первого отжима и свежий зелёный базилик',
        '48-часовая холодная ферментация теста для лёгкости и хруста',
      ],
      kitchenKicker: 'За кулисами',
      kitchenTitle: 'Наша кухня',
      kitchenCard1Title: 'Каменная печь 450°C',
      kitchenCard1Desc:
        'Выпекает пиццу за 90 секунд, сохраняя сочность начинки и хрустящую корочку.',
      kitchenCard2Title: 'Солнечный зал',
      kitchenCard2Desc:
        'Яркий и уютный интерьер, вдохновлённый летом на побережье Амальфи.',
      kitchenCard3Title: 'Ручная раскатка',
      kitchenCard3Desc:
        'Никаких скалок и прессов — каждый краст формируется вручную пиццайоло.',
      valuesKicker: 'Наши принципы',
      valuesTitle: 'Наши ценности',
      values: {
        qualityTitle: 'Качество',
        qualityDesc:
          'Безупречный контроль от выбора муки до свежего листика базилика.',
        traditionTitle: 'Традиции',
        traditionDesc:
          'Уважение к классическим итальянским рецептам в каждом блюде.',
        passionTitle: 'Страсть',
        passionDesc:
          'Готовим каждую пиццу с искренним вдохновением и гордостью.',
        hospitalityTitle: 'Гостеприимство',
        hospitalityDesc:
          'Встречаем каждого гостя как дорогого друга семьи.',
      },
      loveTitle: 'Почему нас любят гости',
      loveDesc:
        'Щедрые начинки, яркие вкусы и неизменное качество превращают обычный ужин в итальянский праздник.',
    },
    delivery: {
      badge: 'Быстрая термо-доставка',
      title: 'Hot Pizza, Fast Delivery!',
      subtitle:
        'Из каменной печи прямо к вашему столу — хрустящая, ароматная и горячая.',
      demoNotice:
        'Демо-информация: сайт демонстрирует интерфейс ресторана. Реальная онлайн-оплата и оформление заказа в этой версии отключены.',
      timeTitle: '30–45 минут',
      timeDesc:
        'Среднее время доставки по центральным районам города в часы работы пиццерии.',
      costTitle: 'Бесплатно от $25',
      costDesc:
        'Для заказов до $25 стоимость доставки $3.00. От $25 — доставляем бесплатно!',
      zonesTitle: '4 зоны доставки',
      zonesDesc:
        'Охватываем Центр, Мирабадский, Чиланзарский и Юнусабадский районы.',
      heatTitle: 'Гарантия тепла',
      heatDesc:
        'Вентилируемые коробки и профессиональные термосумки сохраняют хруст бортиков.',
      howKicker: '4 простых шага',
      howTitle: 'Как это работает',
      steps: {
        s1Title: 'Выберите пиццу',
        s1Desc:
          'Откройте каталог из 16 пицц, пасты и напитков и сохраните любимые блюда.',
        s2Title: 'Оформите заказ',
        s2Desc:
          'Выберите позиции и уточните адрес доставки по телефону или в зале.',
        s3Title: 'Мы готовим пиццу',
        s3Desc:
          'Пиццайоло вручную формует тесто и выпекает пиццу в печи при 450°C.',
        s4Title: 'Наслаждайтесь вкусом!',
        s4Desc:
          'Получите горячую сырную пиццу прямо у двери и разделите радость с близкими.',
      },
      ctaTitle: 'Уже проголодались?',
      ctaDesc:
        'Переходите в наше меню и выберите любимую итальянскую классику.',
    },
    contact: {
      badge: 'Мы всегда на связи',
      title: "Let's Talk Pizza!",
      subtitle:
        'Есть вопросы по ингредиентам, корпоративным заказам или пожелания? Напишите нам!',
      infoKicker: 'Заходите в гости',
      infoTitle: 'Контакты ресторана',
      demoDisclaimer:
        'Примечание: указанные ниже контактные данные являются демонстрационным примером.',
      addressLabel: 'Адрес',
      phoneLabel: 'Телефон',
      formTitle: 'Написать сообщение',
      formDemoNote:
        'Демонстрационная форма: проверяет поля и email в браузере без отправки на сервер.',
      fullName: 'Ваше имя',
      namePlaceholder: 'Введите ваше имя',
      email: 'Email',
      phone: 'Телефон',
      message: 'Сообщение',
      messagePlaceholder: 'Напишите ваш вопрос или отзыв...',
      sendBtn: 'Отправить сообщение',
      errorRequired: 'Пожалуйста, заполните обязательные поля (Имя, Email, Сообщение).',
      errorEmail: 'Пожалуйста, введите корректный адрес электронной почты.',
      successMessage:
        'Спасибо! Ваше сообщение проверено и принято в демонстрационном режиме.',
    },
    footer: {
      tagline:
        'Настоящая итальянская пиццерия: тесто ручной работы, свежие продукты и солнечное гостеприимство.',
      navigation: 'Навигация',
      hoursTitle: 'Время работы',
      weekdays: 'Пн – Пт: 10:00 – 23:00',
      weekends: 'Сб – Вс: 11:00 – 00:00',
      contactsTitle: 'Контакты (Демо)',
      address: 'пр-т Амира Темура, 24, Ташкент (Пример адреса)',
      rights: 'Все права защищены.',
    },
    notFound: {
      title: 'Упс! Этот кусочек потерялся (404)',
      desc: 'Страница, которую вы ищете, не существует.',
      backHome: 'На главную',
    },
  },

  UZ: {
    nav: {
      home: 'Bosh sahifa',
      menu: 'Menyu',
      about: 'Biz haqimizda',
      delivery: 'Yetkazib berish',
      contact: 'Aloqa',
    },
    card: {
      favoritesBtn: 'Sevimlilar',
      inFavorites: 'Saqlangan',
      addFav: 'Sevimlilarga qo‘shish',
      removeFav: 'Sevimlilardan o‘chirish',
    },
    favorites: {
      title: 'Sevimli taomlar',
      empty: 'No favorites yet. Add your favorite pizza!',
      addedToast: 'sevimlilarga qo‘shildi!',
      removedToast: 'sevimlilardan o‘chirildi',
      clearAll: 'Ro‘yxatni tozalash',
      browseMenu: 'Menyuga o‘tish',
    },
    home: {
      heroBadge: 'Haqiqiy italyan pitseriyasi',
      heroTitle: 'Taste The Real Italy!',
      heroSubtitle: 'Mehr bilan tayyorlangan yangi pishirilgan pitsa.',
      orderNow: 'Buyurtma berish',
      exploreMenu: 'Menyuni ko‘rish',
      woodFired: 'Tosh pechda',
      expressDelivery: 'Tezkor yetkazish',
      handmadeDough: 'Qo‘lda ochilgan xamir',
      hotSticker: 'Issiq va qarsildoq!',
      categoriesKicker: 'Ta’bingizni tanlang',
      categoriesTitle: 'Pitsa toifalari',
      categories: {
        classic: 'Klassik pitsa',
        cheese: 'Pishloqli pitsa',
        meat: 'Go‘shtli pitsa',
        vegetarian: 'Sabzavotli pitsa',
        spicy: 'Achchiq pitsa',
      },
      bestSellersKicker: 'Mijozlar tanlovi',
      bestSellersTitle: 'Eng mashhur taomlar',
      viewFullMenu: 'To‘liq menyu',
      whyKicker: 'Bella Pizza standarti',
      whyTitle: 'Nega aynan bizni tanlashadi?',
      why: {
        freshTitle: 'Yangi masalliqlar',
        freshDesc:
          'Quyoshda pishgan San-Marzano pomidorlari, ferma motsarellasi va yangi rayhon har kuni yetkaziladi.',
        doughTitle: 'Qo‘lda tayyorlangan xamir',
        doughDesc:
          '48 soatlik sovuq fermentatsiya xamirni yumshoq va qarsildoq qiladi.',
        recipeTitle: 'Haqiqiy italyan retsepti',
        recipeDesc:
          'Avloddan avlodga o‘tib kelayotgan an’anaviy Neapol pishirish usullari.',
        deliveryTitle: 'Tezkor yetkazib berish',
        deliveryDesc:
          'Maxsus termosumkalar pitsani eshigingizgacha issiq holda yetkazadi.',
      },
      promoBadge: 'Maxsus yozgi taklif',
      promoTitle: 'Pizza Time! Birinchi buyurtmaga 20% CHEGIRMA!',
      promoDesc:
        'Qo‘lda ochilgan xamir, eritilgan pishloq va sersuv masalliqlar bilan haqiqiy Italiya ta’mini his eting.',
      testimonialsKicker: 'Mijozlar fikri',
      testimonialsTitle: 'Pitsa muxlislari nima deydi',
      testimonialsDemoNote:
        'Namoyish maqsadida keltirilgan namunaviy mijozlar fikrlari.',
      reviews: [
        {
          name: 'Sofiya R.',
          role: 'Pitsa ishqibozi (Demo)',
          comment:
            'Margarita xamiri juda yengil va qarsildoq — xuddi Neapoldagidek ta’m!',
        },
        {
          name: 'Temur K.',
          role: 'Doimiy mehmon (Demo)',
          comment:
            'To‘rt Pishloq va Pepperoni issiq holda yetib keldi. Motsarella sifati darhol bilinadi.',
        },
        {
          name: 'Yelena M.',
          role: 'Fud-bloger (Demo)',
          comment:
            'Yorqin muhit, mo‘l masalliqlar va Sitsiliya limonadi Diavola bilan ajoyib mos tushadi!',
        },
      ],
    },
    menu: {
      badge: '16 xil maxsus pitsa va taomlar',
      title: 'Our Delicious Menu',
      subtitle:
        'Tosh pechda pishirilgan pitsalar, uyda tayyorlangan pasta, salatlar va italyan shirinliklarini tanlang.',
      categories: {
        All: 'Barchasi',
        Pizza: 'Pitsa',
        Pasta: 'Pasta',
        Salads: 'Salatlar',
        Drinks: 'Ichimliklar',
        Desserts: 'Shirinliklar',
      },
      searchPlaceholder: 'Taom nomi yoki masalliqlar bo‘yicha qidirish...',
      sortDefault: 'Saralash: Standart',
      sortLowHigh: 'Narx: Arzondan qimmatga',
      sortHighLow: 'Narx: Qimmatdan arzonga',
      activeFilter: 'Tanlangan toifa',
      clearFilter: 'Tozalash',
      showingCount: 'Ko‘rsatilayotgan taomlar',
      notFoundTitle: 'So‘rovingiz bo‘yicha taom topilmadi',
      notFoundDesc: 'Boshqa so‘z kiriting yoki toifa filtrini tozalang.',
      resetBtn: 'Filtrlarni tiklash',
    },
    about: {
      badge: 'An’ana va ishtiyoq',
      title: 'Our Italian Story',
      subtitle:
        'Quyoshli italyan ko‘cha taomlari va hunarmand xamiriga bo‘lgan mehr qanday qilib BELLA PIZZA ga aylandi.',
      storyKicker: 'Birinchi kundan boshlab',
      storyTitle: 'Haqiqiy italyan an’analaridan tug‘ilgan',
      storyText1:
        'BELLA PIZZA oddiy orzu bilan boshlangan: haqiqiy italyan pitseriyasining iliqligi, yorqin ranglari va betakror hidini har bir dasturxonga olib kirish.',
      storyText2:
        'Har tong oliy navli un, toza suv, dengiz tuzi va tabiiy xamirturush qorilib, 450°C tosh pechda pishirishdan oldin 48 soat tindiriladi.',
      philosophyTitle: 'Bizning falsafamiz',
      philosophyText:
        'Ajoyib pitsa shoshma-shosharlikni yoqtirmaydi. Halol, yangi masalliqlar va sabr-toqat oila davrasida unutilmas lahzalarni yaratadi.',
      ingredientsKicker: 'Fermadan pechgacha',
      ingredientsTitle: 'Har kuni yangi masalliqlar',
      ingredientsText:
        'Har bir bo‘lak tabiiy ta’mga boy bo‘lishi uchun ishonchli fermerlar va italyan ishlab chiqaruvchilari bilan hamkorlik qilamiz.',
      ingredientPoints: [
        'Shakar qo‘shilmagan ezilgan San-Marzano pomidorlari',
        '100% tabiiy fior di latte motsarella pishlog‘i',
        'Birinchi siqim zaytun moyi va yangi uzilgan rayhon',
        'Yengil hazm va qarsildoqlik uchun 48 soatlik sovuq fermentatsiya',
      ],
      kitchenKicker: 'Oshxonamizda',
      kitchenTitle: 'Bizning oshxona',
      kitchenCard1Title: '450°C Tosh Pech',
      kitchenCard1Desc:
          'Har bir pitsani 90 soniyada pishirib, ichini sersuv va chetlarini qarsildoq qiladi.',
      kitchenCard2Title: 'Quyoshli Zal',
      kitchenCard2Desc:
        'Amalfi yozi va oilaviy uchrashuvlardan ilhomlangan yorqin va shinam muhit.',
      kitchenCard3Title: 'Qo‘lda ochilgan xamir',
      kitchenCard3Desc:
        'Hech qanday mashinasiz — har bir xamir bo‘lagi pitssayolo qo‘li bilan ehtiyotkorlik bilan ochiladi.',
      valuesKicker: 'Bizning qadriyatlar',
      valuesTitle: 'Bizning qadriyatlarimiz',
      values: {
        qualityTitle: 'Sifat',
        qualityDesc:
          'Un tanlashdan tortib so‘nggi rayhon barginigacha qat’iy nazorat.',
        traditionTitle: 'An’ana',
        traditionDesc:
          'Har bir retseptda haqiqiy italyan oshpazlik merosiga hurmat.',
        passionTitle: 'Ishtiyoq',
        passionDesc:
          'Har bir pitsa samimiy mehr va g‘urur bilan tayyorlanadi.',
        hospitalityTitle: 'Mehmondo‘stlik',
        hospitalityDesc:
          'Har bir mehmonni ilk salomdanoq o‘z oila a’zodek kutib olamiz.',
      },
      loveTitle: 'Nega mijozlar bizni yaxshi ko‘rishadi',
      loveDesc:
        'Mo‘l masalliqlar, yorqin ta’mlar va barqaror sifat har bir ovqatlanishni italyan bayramiga aylantiradi.',
    },
    delivery: {
      badge: 'Tezkor termo-yetkazish',
      title: 'Hot Pizza, Fast Delivery!',
      subtitle:
        'Tosh pechimizdan to‘g‘ri dasturxoningizga — qarsildoq, xushbo‘y va issiq.',
      demoNotice:
        'Demo ma’lumot: ushbu sayt restoran interfeysini namoyish etadi. Haqiqiy onlayn to‘lov tizimi bu demo versiyada ulanmagan.',
      timeTitle: '30–45 daqiqa',
      timeDesc:
        'Ish vaqti davomida shaharning markaziy tumanlari bo‘ylab o‘rtacha yetkazib berish vaqti.',
      costTitle: '$25 dan bepul',
      costDesc:
        '$25 gacha bo‘lgan buyurtmalar uchun yetkazish $3.00. $25 dan yuqori buyurtmalarga — bepul!',
      zonesTitle: '4 ta yetkazish hududi',
      zonesDesc:
        'Markaz, Mirobod, Chilonzor va Yunusobod tumanlarini qamrab olamiz.',
      heatTitle: 'Issiqlik kafolati',
      heatDesc:
        'Shamollatiladigan qutilar va termosumkalar pitsa chetlarining qarsildoqligini saqlaydi.',
      howKicker: '4 oddiy qadam',
      howTitle: 'Bu qanday ishlaydi',
      steps: {
        s1Title: 'Pitsangizni tanlang',
        s1Desc:
          '16 xil maxsus pitsa, pasta va ichimliklarni ko‘rib chiqing va sevimlilarini saqlang.',
        s2Title: 'Buyurtma bering',
        s2Desc:
          'Taomlarni tanlang va telefon yoki zal orqali yetkazish manzilini tasdiqlang.',
        s3Title: 'Biz pitsani tayyorlaymiz',
        s3Desc:
          'Pitssayolo xamirni qo‘lda ochadi va 450°C pechda yangi pishiradi.',
        s4Title: 'Taomdan rohatlaning!',
        s4Desc:
          'Issiq, pishloqli pitsani eshigingiz oldida qabul qiling va yaqinlaringiz bilan baham ko‘ring.',
      },
      ctaTitle: 'Qorningiz ochdimi?',
      ctaDesc:
        'To‘liq menyumizga o‘ting va sevimli italyan klassikasini tanlang.',
    },
    contact: {
      badge: 'Biz bilan bog‘laning',
      title: "Let's Talk Pizza!",
      subtitle:
        'Masalliqlar, jamoaviy buyurtmalar yoki takliflar bo‘yicha savolingiz bormi? Bizga yozing!',
      infoKicker: 'Tashrif buyuring',
      infoTitle: 'Restoran ma’lumotlari',
      demoDisclaimer:
        'Eslatma: quyida keltirilgan aloqa ma’lumotlari namoyish (demo) sifatida berilgan.',
      addressLabel: 'Manzil',
      phoneLabel: 'Telefon',
      formTitle: 'Xabar yuborish',
      formDemoNote:
        'Demo shakl: ma’lumotlarni brauzerda tekshiradi, tashqi serverga yubormaydi.',
      fullName: 'To‘liq ismingiz',
      namePlaceholder: 'Ismingizni kiriting',
      email: 'Email',
      phone: 'Telefon',
      message: 'Xabar',
      messagePlaceholder: 'Xabaringiz yoki savolingizni shu yerga yozing...',
      sendBtn: 'Xabarni yuborish',
      errorRequired: 'Iltimos, barcha majburiy maydonlarni to‘ldiring (Ism, Email, Xabar).',
      errorEmail: 'Iltimos, to‘g‘ri email manzilini kiriting.',
      successMessage:
        'Rahmat! Xabaringiz tekshirildi va demo rejimida qabul qilindi.',
    },
    footer: {
      tagline:
        'Haqiqiy italyan pitseriyasi: qo‘lda ochilgan xamir, yangi masalliqlar va quyoshli mehmondo‘stlik.',
      navigation: 'Navigatsiya',
      hoursTitle: 'Ish vaqti',
      weekdays: 'Du – Ju: 10:00 – 23:00',
      weekends: 'Sha – Ya: 11:00 – 00:00',
      contactsTitle: 'Kontaktlar (Demo)',
      address: 'Amir Temur shoh ko‘chasi, 24, Toshkent (Namuna manzil)',
      rights: 'Barcha huquqlar himoyalangan.',
    },
    notFound: {
      title: 'Voy! Bu bo‘lak topilmadi (404)',
      desc: 'Siz qidirayotgan sahifa mavjud emas.',
      backHome: 'Bosh sahifaga qaytish',
    },
  },

  IT: {
    nav: {
      home: 'Home',
      menu: 'Menu',
      about: 'Chi Siamo',
      delivery: 'Consegna',
      contact: 'Contatti',
    },
    card: {
      favoritesBtn: 'Preferiti',
      inFavorites: 'Salvata',
      addFav: 'Aggiungi ai preferiti',
      removeFav: 'Rimuovi dai preferiti',
    },
    favorites: {
      title: 'I Tuoi Preferiti',
      empty: 'No favorites yet. Add your favorite pizza!',
      addedToast: 'aggiunta ai preferiti!',
      removedToast: 'rimossa dai preferiti',
      clearAll: 'Svuota preferiti',
      browseMenu: 'Esplora il Menu',
    },
    home: {
      heroBadge: 'Autentica Pizzeria al Forno a Pietra',
      heroTitle: 'Taste The Real Italy!',
      heroSubtitle: 'Pizza appena sfornata, fatta con amore.',
      orderNow: 'Ordina Ora',
      exploreMenu: 'Esplora il Menu',
      woodFired: 'Forno a Pietra',
      expressDelivery: 'Consegna Rapida',
      handmadeDough: 'Impasto a Mano',
      hotSticker: 'Calda e Croccante!',
      categoriesKicker: 'Scegli il Tuo Gusto',
      categoriesTitle: 'Categorie di Pizza',
      categories: {
        classic: 'Pizza Classica',
        cheese: 'Pizza ai Formaggi',
        meat: 'Pizza con Carne',
        vegetarian: 'Pizza Vegetariana',
        spicy: 'Pizza Piccante',
      },
      bestSellersKicker: 'I Più Amati',
      bestSellersTitle: 'I Nostri Best Seller',
      viewFullMenu: 'Menu Completo',
      whyKicker: 'Lo Standard Bella Pizza',
      whyTitle: 'Perché Sceglierci?',
      why: {
        freshTitle: 'Ingredienti Freschi',
        freshDesc:
          'Pomodori San Marzano maturati al sole, mozzarella fresca e basilico profumato ogni giorno.',
        doughTitle: 'Impasto Fatto a Mano',
        doughDesc:
          'Lievitazione lenta di 48 ore per un cornicione leggero, alveolato e croccante.',
        recipeTitle: 'Ricetta Autentica Italiana',
        recipeDesc:
          'Tecniche tradizionali napoletane tramandate da generazioni di maestri pizzaioli.',
        deliveryTitle: 'Consegna Veloce',
        deliveryDesc:
          'Borse termiche professionali mantengono la pizza fumante fino a casa tua.',
      },
      promoBadge: 'Offerta Estiva Speciale',
      promoTitle: 'Pizza Time! 20% di SCONTO sul Primo Ordine!',
      promoDesc:
        'Vivi i sapori dell’estate italiana con impasto steso a mano, mozzarella filante e ingredienti genuini.',
      testimonialsKicker: 'Dicono di Noi',
      testimonialsTitle: 'Parola agli Amanti della Pizza',
      testimonialsDemoNote:
        'Recensioni dimostrative mostrate a scopo illustrativo.',
      reviews: [
        {
          name: 'Sofia R.',
          role: 'Amante della Pizza (Demo)',
          comment:
            'Il cornicione della Margherita è soffice e croccante al punto giusto. Sembra di essere a Napoli!',
        },
        {
          name: 'Timur K.',
          role: 'Cliente Abituale (Demo)',
          comment:
            'Quattro Formaggi e Pepperoni arrivate caldissime. Si sente subito la qualità della mozzarella.',
        },
        {
          name: 'Elena M.',
          role: 'Food Blogger (Demo)',
          comment:
            'Atmosfera solare, condimenti generosi e la limonata siciliana è perfetta con la Diavola!',
        },
      ],
    },
    menu: {
      badge: '16 Pizze D’Autore e Specialità',
      title: 'Our Delicious Menu',
      subtitle:
        'Scopri le nostre pizze artigianali, pasta fresca fatta a mano, insalate e dolci italiani.',
      categories: {
        All: 'Tutti',
        Pizza: 'Pizza',
        Pasta: 'Pasta',
        Salads: 'Insalate',
        Drinks: 'Bevande',
        Desserts: 'Dolci',
      },
      searchPlaceholder: 'Cerca pizza, pasta, ingredienti...',
      sortDefault: 'Ordina: Consigliati',
      sortLowHigh: 'Prezzo: Dal più basso',
      sortHighLow: 'Prezzo: Dal più alto',
      activeFilter: 'Filtro attivo',
      clearFilter: 'Rimuovi filtro',
      showingCount: 'Piatti mostrati',
      notFoundTitle: 'Nessun piatto trovato',
      notFoundDesc: 'Prova un altro termine di ricerca o reimposta i filtri.',
      resetBtn: 'Reimposta Filtri',
    },
    about: {
      badge: 'Tradizione e Passione',
      title: 'Our Italian Story',
      subtitle:
        'Come l’amore per lo street food italiano e l’impasto a lunga lievitazione è diventato BELLA PIZZA.',
      storyKicker: 'Dal Primo Giorno',
      storyTitle: 'Nata dalle Vere Tradizioni Italiane',
      storyText1:
        'BELLA PIZZA nasce da un sogno semplice: portare il calore, i colori e il profumo inconfondibile di una vera pizzeria italiana su ogni tavola.',
      storyText2:
        'Ogni mattina impastiamo farina selezionata, acqua pura, sale marino e lievito madre, lasciando maturare l’impasto per 48 ore prima della cottura a 450°C.',
      philosophyTitle: 'La Nostra Filosofia',
      philosophyText:
        'La grande pizza non conosce scorciatoie. Ingredienti semplici e genuini uniti a pazienza e gioia creano momenti indimenticabili.',
      ingredientsKicker: 'Dalla Terra al Forno',
      ingredientsTitle: 'Ingredienti Freschi Ogni Giorno',
      ingredientsText:
        'Collaboriamo con produttori locali e italiani selezionati per offrire sapori autentici in ogni fetta.',
      ingredientPoints: [
        'Pomodori pelati stile San Marzano senza zuccheri aggiunti',
        '100% pura mozzarella fior di latte filante',
        'Olio extravergine d’oliva spremuto a freddo e basilico fresco',
        'Impasto maturato 48 ore per massima digeribilità e croccantezza',
      ],
      kitchenKicker: 'Dietro il Bancone',
      kitchenTitle: 'La Nostra Cucina',
      kitchenCard1Title: 'Forno a Pietra 450°C',
      kitchenCard1Desc:
        'Cuoce ogni pizza in 90 secondi, mantenendo il ripieno succoso e il bordo dorato.',
      kitchenCard2Title: 'Sala Solare',
      kitchenCard2Desc:
        'Un ambiente vivace e accogliente ispirato all’estate della Costiera Amalfitana.',
      kitchenCard3Title: 'Stesura a Mano',
      kitchenCard3Desc:
        'Mai stesa con il mattarello: ogni panetto viene lavorato delicatamente a mano.',
      valuesKicker: 'I Nostri Principi',
      valuesTitle: 'I Nostri Valori',
      values: {
        qualityTitle: 'Qualità',
        qualityDesc:
          'Standard rigorosi dalla scelta della farina all’ultima foglia di basilico.',
        traditionTitle: 'Tradizione',
        traditionDesc:
          'Rispetto per l’autentica cultura gastronomica italiana in ogni ricetta.',
        passionTitle: 'Passione',
        passionDesc:
          'Ogni pizza è preparata con entusiasmo sincero e orgoglio artigianale.',
        hospitalityTitle: 'Ospitalità',
        hospitalityDesc:
          'Accogliamo ogni ospite come uno di famiglia fin dal primo sorriso.',
      },
      loveTitle: 'Perché i Clienti Ci Amano',
      loveDesc:
        'Condimenti generosi, sapori solari e qualità costante trasformano ogni pasto in una festa italiana.',
    },
    delivery: {
      badge: 'Consegna Termica Rapida',
      title: 'Hot Pizza, Fast Delivery!',
      subtitle:
        'Dal nostro forno a pietra direttamente a casa tua: croccante, profumata e caldissima.',
      demoNotice:
        'Avviso Demo: questo sito mostra un’interfaccia dimostrativa. Pagamenti e ordini online reali non sono attivi.',
      timeTitle: '30–45 Minuti',
      timeDesc:
        'Tempo medio di consegna nei quartieri centrali durante gli orari di apertura.',
      costTitle: 'Gratis Oltre $25',
      costDesc:
        'Consegna a $3.00 per ordini inferiori a $25. Gratuita per tutti gli ordini da $25!',
      zonesTitle: '4 Zone di Consegna',
      zonesDesc:
        'Copriamo Centro Città, Mirabad, Chilanzar e Yunusabad.',
      heatTitle: 'Garanzia Calore',
      heatDesc:
        'Scatole traspiranti e borse termiche preservano la fragranza dell’impasto.',
      howKicker: '4 Semplici Passi',
      howTitle: 'Come Funziona',
      steps: {
        s1Title: 'Scegli la Tua Pizza',
        s1Desc:
          'Esplora le nostre 16 pizze speciali, paste e bevande e salva le tue preferite.',
        s2Title: 'Effettua l’Ordine',
        s2Desc:
          'Seleziona i piatti e conferma l’indirizzo telefonicamente o al bancone.',
        s3Title: 'Prepariamo la Pizza',
        s3Desc:
          'I nostri pizzaioli stendono l’impasto a mano e lo cuociono a 450°C.',
        s4Title: 'Buon Appetito!',
        s4Desc:
          'Ricevi la tua pizza calda e filante alla porta e condividi il gusto.',
      },
      ctaTitle: 'Hai Già Fame?',
      ctaDesc:
        'Scopri il nostro menu completo e scegli i tuoi classici italiani preferiti.',
    },
    contact: {
      badge: 'Parliamo Insieme',
      title: "Let's Talk Pizza!",
      subtitle:
        'Domande sugli ingredienti, ordini per gruppi o suggerimenti? Scrivici quando vuoi.',
      infoKicker: 'Vieni a Trovarci',
      infoTitle: 'Informazioni Ristorante',
      demoDisclaimer:
        'Nota: i contatti riportati di seguito sono dati dimostrativi di esempio.',
      addressLabel: 'Indirizzo',
      phoneLabel: 'Telefono',
      formTitle: 'Inviaci un Messaggio',
      formDemoNote:
        'Modulo dimostrativo: valida i campi nel browser senza inviare dati a un server esterno.',
      fullName: 'Nome Completo',
      namePlaceholder: 'Inserisci il tuo nome',
      email: 'Email',
      phone: 'Telefono',
      message: 'Messaggio',
      messagePlaceholder: 'Scrivi qui il tuo messaggio o la tua domanda...',
      sendBtn: 'Invia Messaggio',
      errorRequired: 'Compila tutti i campi obbligatori (Nome, Email, Messaggio).',
      errorEmail: 'Inserisci un indirizzo email valido.',
      successMessage:
        'Grazie! Il tuo messaggio è stato verificato e registrato in modalità demo.',
    },
    footer: {
      tagline:
        'Autentica pizzeria italiana con impasto steso a mano, ingredienti freschi e calda ospitalità mediterranea.',
      navigation: 'Navigazione',
      hoursTitle: 'Orari di Apertura',
      weekdays: 'Lun – Ven: 10:00 – 23:00',
      weekends: 'Sab – Dom: 11:00 – 00:00',
      contactsTitle: 'Contatti (Demo)',
      address: 'Viale Amir Temur 24, Tashkent (Indirizzo Demo)',
      rights: 'Tutti i diritti riservati.',
    },
    notFound: {
      title: 'Ops! Questa fetta non si trova (404)',
      desc: 'La pagina che stai cercando non esiste.',
      backHome: 'Torna alla Home',
    },
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function NotFoundPage({ t }) {
  return (
    <div className="bp-section bp-section-cream">
      <div className="bp-container bp-empty-state">
        <h2>{t.notFound.title}</h2>
        <p>{t.notFound.desc}</p>
        <Link to="/" className="bp-btn bp-btn-red">
          {t.notFound.backHome}
        </Link>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('bella_pizza_theme') || 'light';
  });

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('bella_pizza_lang');
    return saved && TRANSLATIONS[saved] ? saved : 'EN';
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('bella_pizza_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('bella_pizza_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('bella_pizza_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('bella_pizza_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const changeLang = (newLang) => {
    if (TRANSLATIONS[newLang]) {
      setLang(newLang);
    }
  };

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? '' : current));
    }, 2400);
  };

  const toggleFavorite = (item) => {
    const itemName = item.name[lang] || item.name.EN;
    setFavorites((prev) => {
      const exists = prev.includes(item.id);
      if (exists) {
        triggerToast(`${itemName} — ${TRANSLATIONS[lang].favorites.removedToast}`);
        return prev.filter((id) => id !== item.id);
      } else {
        triggerToast(`${itemName} — ${TRANSLATIONS[lang].favorites.addedToast}`);
        return [...prev, item.id];
      }
    });
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const t = TRANSLATIONS[lang];
  const favoriteItems = MENU_ITEMS.filter((item) =>
    favorites.includes(item.id)
  );

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        changeLang,
        favorites,
        toggleFavorite,
        favoritesOpen,
        setFavoritesOpen,
        t,
      }}
    >
      <HashRouter>
        <ScrollToTop />
        <div className={`bp-app-shell theme-${theme}`}>
          <Header />

          <main className="bp-main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/delivery" element={<Delivery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFoundPage t={t} />} />
            </Routes>
          </main>

          <Footer />

          {/* Favorites Modal Drawer */}
          {favoritesOpen && (
            <div
              className="bp-modal-backdrop"
              onClick={(e) => {
                if (e.target === e.currentTarget) setFavoritesOpen(false);
              }}
            >
              <div className="bp-fav-drawer" role="dialog" aria-modal="true">
                <div className="bp-fav-drawer-header">
                  <div className="bp-fav-drawer-title">
                    <Heart size={20} fill="currentColor" />
                    <h3>
                      {t.favorites.title} ({favoriteItems.length})
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="bp-close-drawer-btn"
                    onClick={() => setFavoritesOpen(false)}
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="bp-fav-drawer-body">
                  {favoriteItems.length === 0 ? (
                    <div className="bp-fav-empty">
                      <Heart size={42} />
                      <p>{t.favorites.empty}</p>
                      <Link
                        to="/menu"
                        className="bp-btn bp-btn-red"
                        onClick={() => setFavoritesOpen(false)}
                      >
                        {t.favorites.browseMenu}
                      </Link>
                    </div>
                  ) : (
                    favoriteItems.map((item) => (
                      <div key={item.id} className="bp-fav-row">
                        <img
                          src={item.image}
                          alt={item.name[lang] || item.name.EN}
                        />
                        <div className="bp-fav-row-info">
                          <h4>{item.name[lang] || item.name.EN}</h4>
                          <span>${item.price.toFixed(2)}</span>
                        </div>
                        <button
                          type="button"
                          className="bp-fav-remove-btn"
                          onClick={() => toggleFavorite(item)}
                          title={t.card.removeFav}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {favoriteItems.length > 0 && (
                  <div className="bp-fav-drawer-footer">
                    <button
                      type="button"
                      className="bp-btn bp-btn-outline-dark"
                      onClick={clearFavorites}
                    >
                      {t.favorites.clearAll}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Notification Toast */}
          {toast && (
            <div className="bp-toast" role="status">
              <Heart size={16} fill="currentColor" />
              <span>{toast}</span>
            </div>
          )}
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
}

export default App;