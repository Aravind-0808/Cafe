import React, { useState } from 'react';
import { useCart } from './CartContext';
import { Eye, X, Coffee, Heart, Plus } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const MENU_ITEMS = [
  {
    id: 1,
    title: 'Gold Leaf Espresso',
    category: 'signature',
    price: '$8.50',
    desc: 'Double shot of organic single-origin espresso extracted over standard temperature and topped with premium edible 24k gold flakes.',
    image: '/assets/coffee_brewing.png',
    badge: 'Signature',
    tags: ['Organic', 'Elite'],
    origin: 'Sidama, Ethiopia',
    notes: 'Dark cocoa, honey blossom, orange zest',
    brewMethod: 'Espresso Machine (9 Bar)',
    nutrition: 'Calories: 5kcal | Caffeine: 160mg | Sugar: 0g'
  },
  {
    id: 2,
    title: 'Lavender Oat Latte',
    category: 'hot',
    price: '$5.80',
    desc: 'Velvety micro-foamed oat milk poured over double-shot espresso, lightly sweetened with our organic wild lavender blossom reduction.',
    image: '/assets/coffee_brewing.png',
    badge: 'Best Seller',
    tags: ['Vegan', 'Floral'],
    origin: 'Huila, Colombia',
    notes: 'Floral lavender, vanilla pod, toasted oat',
    brewMethod: 'Steamed Infusion',
    nutrition: 'Calories: 140kcal | Caffeine: 120mg | Sugar: 8g'
  },
  {
    id: 3,
    title: 'Rosemary Honey Brew',
    category: 'chilled',
    price: '$6.20',
    desc: 'Our signature 18-hour cold brew steeped with fresh rosemary sprigs, sweetened with locally harvested raw organic honey, served over crystal clear ice.',
    image: '/assets/coffee_brewing.png',
    badge: 'Chef Special',
    tags: ['Gluten Free', 'Herbal'],
    origin: 'Matagalpa, Nicaragua',
    notes: 'Pine needles, wild honey, black tea',
    brewMethod: '18-Hour Drip',
    nutrition: 'Calories: 45kcal | Caffeine: 180mg | Sugar: 10g'
  },
  {
    id: 4,
    title: 'Pistachio Matcha',
    category: 'signature',
    price: '$6.50',
    desc: 'Ceremonial-grade Japanese stone-ground Uji matcha, whisked to perfection and layered over creamy house pistachio cold-foam and almond milk.',
    image: '/assets/coffee_brewing.png',
    badge: 'Trending',
    tags: ['Vegan', 'Antioxidant'],
    origin: 'Kyoto, Japan',
    notes: 'Toasted pistachio, sweet grassy matcha, nuttiness',
    brewMethod: 'Chasen Whisked',
    nutrition: 'Calories: 180kcal | Caffeine: 70mg | Sugar: 6g'
  },
  {
    id: 5,
    title: 'Brûlée Croissant',
    category: 'pastries',
    price: '$4.90',
    desc: 'Flaky, buttery double-baked croissant filled with rich vanilla-bean pastry custard, coated in a caramelized glass sugar crust.',
    image: '/assets/premium_pastry.png',
    badge: 'Fresh Daily',
    tags: ['Sweet', 'Bakery'],
    origin: 'Aroma Artisan Bakery',
    notes: 'Burnt sugar, butter, Madagascar vanilla',
    brewMethod: 'Bake Roastery',
    nutrition: 'Calories: 380kcal | Fats: 18g | Sugar: 12g'
  },
  {
    id: 6,
    title: 'Smoked Salmon Cruffin',
    category: 'pastries',
    price: '$5.50',
    desc: 'Savory layered cruffin filled with whipped chive cream cheese, smoked Atlantic salmon ribbons, topped with everything bagel seasoning.',
    image: '/assets/premium_pastry.png',
    badge: 'New',
    tags: ['Savory', 'Gourmet'],
    origin: 'Aroma Artisan Bakery',
    notes: 'Chive herb, smoked wood, flaky butter',
    brewMethod: 'Oven Roasted',
    nutrition: 'Calories: 410kcal | Protein: 12g | Carbs: 22g'
  }
];

export default function Menu() {
  const [filter, setFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [favorites, setFavorites] = useState({});
  const { addToCart } = useCart();

  const categories = [
    { id: 'all', name: 'Full Menu' },
    { id: 'signature', name: 'Signatures' },
    { id: 'hot', name: 'Hot Brews' },
    { id: 'chilled', name: 'Chilled' },
    { id: 'pastries', name: 'Pastries' }
  ];

  const filteredItems = filter === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  const handleAddToCart = (item, e) => {
    if (e) e.stopPropagation();
    const cartItem = {
      id: item.id,
      name: item.title,
      price: parseFloat(item.price.replace('$', '')),
      image: item.image,
      category: item.category,
      isCustom: false
    };
    addToCart(cartItem);
  };

  const toggleFavorite = (itemId, e) => {
    if (e) e.stopPropagation();
    setFavorites(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        
        <div className="section-header">
          <ScrollReveal animation="fade-up">
            <span className="section-subtitle">Curated Offerings</span>
            <h2 className="section-title">Sensory Delights</h2>
          </ScrollReveal>
        </div>

        {/* Filter Navigation Buttons */}
        <div className="menu-filters">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid with Staggered Viewport Reveals */}
        <div className="menu-grid">
          {filteredItems.map((item, index) => (
            <ScrollReveal 
              key={item.id} 
              animation="fade-up" 
              delay={(index % 3) * 100}
            >
              <div className="menu-card">
                
                {/* Product Visual Area */}
                <div className="menu-card-top">
                  <img src={item.image} alt={item.title} className="menu-card-img" />
                  {item.badge && (
                    <span className="menu-card-badge">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Title & Price Information */}
                <div className="menu-card-info">
                  <div className="menu-card-title-row">
                    <h3 className="menu-card-title">{item.title}</h3>
                    <span className="menu-card-price">{item.price}</span>
                  </div>
                  
                  <p className="menu-card-desc">{item.desc}</p>
                  
                  {/* Dietary/Feature Tags */}
                  <div className="menu-card-tags">
                    {item.tags.map(tag => (
                      <span key={tag} className="menu-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Card Interaction Row */}
                <div className="menu-card-buttons-row">
                  <button 
                    className="menu-card-btn add-to-tray-btn"
                    onClick={(e) => handleAddToCart(item, e)}
                  >
                    <Plus size={14} />
                    <span>Add to Tray</span>
                  </button>
                  <button 
                    className="menu-card-btn view-details-btn"
                    onClick={() => setSelectedItem(item)}
                    style={{ flexGrow: 0, padding: '10px' }}
                    aria-label="View Details"
                  >
                    <Eye size={16} />
                  </button>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Dynamic Glassmorphic Info Modal */}
      {selectedItem && (
        <div className="menu-modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="menu-modal" onClick={(e) => e.stopPropagation()}>
            
            <button className="modal-close-btn" onClick={() => setSelectedItem(null)}>
              <X size={18} />
            </button>

            {/* Modal Image Header */}
            <div className="modal-img-wrapper">
              <img src={selectedItem.image} alt={selectedItem.title} className="modal-img" />
            </div>

            {/* Modal Text Content */}
            <div className="modal-content">
              <div className="modal-header">
                <h3 className="modal-title">{selectedItem.title}</h3>
                <span className="modal-price">{selectedItem.price}</span>
              </div>

              <p className="modal-desc" style={{ color: 'var(--text-secondary)' }}>
                {selectedItem.desc}
              </p>

              {/* Multi-Dimensional Details Table */}
              <div className="modal-detail-grid">
                <div className="modal-detail-item">
                  <h4>Sourcing Origin</h4>
                  <p>{selectedItem.origin}</p>
                </div>
                <div className="modal-detail-item">
                  <h4>Flavor Profile</h4>
                  <p>{selectedItem.notes}</p>
                </div>
                <div className="modal-detail-item">
                  <h4>Extraction Craft</h4>
                  <p>{selectedItem.brewMethod}</p>
                </div>
                <div className="modal-detail-item">
                  <h4>Nutrition Facts</h4>
                  <p>{selectedItem.nutrition}</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn btn-primary" 
                  style={{ flexGrow: 1 }}
                  onClick={() => {
                    handleAddToCart(selectedItem);
                    setSelectedItem(null);
                  }}
                >
                  <Coffee size={18} />
                  <span>Add to Order Tray</span>
                </button>
                <button 
                  className={`btn btn-secondary ${favorites[selectedItem.id] ? 'btn-fav-active' : ''}`}
                  onClick={(e) => toggleFavorite(selectedItem.id, e)}
                  aria-label="Add to Favorites"
                >
                  <Heart 
                    size={18} 
                    fill={favorites[selectedItem.id] ? 'var(--accent)' : 'none'}
                    style={{ color: favorites[selectedItem.id] ? 'var(--accent)' : 'var(--text-primary)' }}
                  />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
