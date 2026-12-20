import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Search,
  Sparkles,
  CheckCircle,
  ShoppingBag,
  User
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import './Shop.css';

const WHATSAPP_NUMBER = '919565166899';
const SHOP_PROPRIETOR = 'Santosh Kumar Yadav';
const SHOP_ADDRESS = 'Gaurachauki–Maskanwa Road, Bhagatganj Chauraha, Malhipur, Gonda, Uttar Pradesh 271305';
const SHOP_ADDRESS_HINDI = 'गौराचौकी–मसकनवां रोड, भगतगंज चौराहा, मल्हीपुर - गोंडा';
const SHOP_PLUS_CODE = '3C7G+HCX, Malhipur, Uttar Pradesh 271305';
const SHOP_LAT = '27.063832';
const SHOP_LNG = '82.426207';
const SHOP_MAPS_URL = `https://www.google.com/maps?q=${SHOP_LAT},${SHOP_LNG}`;
const SHOP_MAPS_EMBED = `https://www.google.com/maps?q=${SHOP_LAT},${SHOP_LNG}&z=16&output=embed`;

const getWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const SHOP_CATEGORIES = [
  {
    id: 'Sweets',
    title: 'Fresh Sweets',
    shortDesc: 'Gulab Jamun, Rasmalai, Barfi, Laddu, Jalebi & festival mithai.',
    image: '/shop/sweets.jpg',
    groupNote: 'Pure khoya & desi ghee crafted daily'
  },
  {
    id: 'Dairy Products',
    title: 'Dairy & Fresh',
    shortDesc: 'Fresh Paneer, Pure Khoya (Mawa), Green Valley Matar, Milk, Dahi & Ghee.',
    image: '/shop/dairy.jpg',
    groupNote: 'Fresh daily supply • Retail & bulk available'
  },
  {
    id: 'Snacks & Chai',
    title: 'Snacks & Chai',
    shortDesc: 'Hot crispy Samosa, Mix Pakodi, Kachori & Special Kulhad Chai.',
    image: '/shop/snacks.jpg',
    groupNote: 'Freshly fried & served hot throughout the day'
  },
  {
    id: 'Fast Food & Chaat',
    title: 'Fast Food & Chaat',
    shortDesc: 'Chowmein, Chaat, Pani Puri, Manchurian, Momos, Fries & Chilli Potato.',
    image: '/shop/fastfood.jpg',
    groupNote: 'Freshly prepared to order • Dine-in & takeaway'
  }
];

const SHOP_ITEMS = [
  // Sweets
  {
    name: 'Gulab Jamun',
    category: 'Sweets',
    tag: 'Bestseller',
    desc: 'Soft, warm khoya gulab jamuns soaked in fragrant saffron-cardamom sugar syrup.',
    image: '/shop/sweets-gulab-jamun.jpg'
  },
  {
    name: 'Rasmalai',
    category: 'Sweets',
    tag: 'Popular',
    desc: 'Delicate chhena patties steeped in chilled saffron and pistachio malai milk.',
    image: '/shop/sweets-rasmalai.jpg'
  },
  {
    name: 'Barfi & Kaju Katli',
    category: 'Sweets',
    tag: 'Fresh Daily',
    desc: 'Rich milk barfi, pistachio barfi, and classic silver-leaf kaju katli for every occasion.',
    image: '/shop/sweets-barfi-kaju-katli.jpg'
  },
  {
    name: 'Motichoor & Besan Laddu',
    category: 'Sweets',
    tag: 'Festival Special',
    desc: 'Aromatic laddus prepared in pure ghee, ideal for celebrations and gift boxes.',
    image: '/shop/sweets-laddu.jpg'
  },
  {
    name: 'Hot Jalebi & Imarti',
    category: 'Sweets',
    tag: 'Served Hot',
    desc: 'Crispy, golden spiral jalebis and imartis dipped fresh in warm sugar syrup.',
    image: '/shop/sweets-jalebi-imarti.jpg'
  },
  {
    name: 'Custom Mithai Gift Box',
    category: 'Sweets',
    tag: 'Bulk Available',
    desc: 'Assorted freshly packed sweet boxes for weddings, festivals, and family gifting.',
    image: '/shop/sweets-gift-box.jpg'
  },

  // Dairy Products
  {
    name: 'Fresh Malai Paneer',
    category: 'Dairy Products',
    tag: 'Daily Fresh',
    desc: 'Soft, pure, preservative-free paneer made fresh every morning for home & party cooking.',
    image: '/shop/dairy-paneer.jpg'
  },
  {
    name: 'Pure Khoya (Mawa)',
    category: 'Dairy Products',
    tag: 'Pure & Thick',
    desc: 'Authentic slow-reduced khoya ideal for sweets, halwa, and festive dishes.',
    image: '/shop/dairy-khoya.jpg'
  },
  {
    name: 'Green Valley Matar',
    category: 'Dairy Products',
    tag: 'Fresh Stock',
    desc: 'Sweet, tender green matar available in retail packs and bulk quantities.',
    image: '/shop/dairy-matar.jpg'
  },
  {
    name: 'Fresh Milk & Dahi (Curd)',
    category: 'Dairy Products',
    tag: 'Daily Supply',
    desc: 'Thick, creamy fresh milk and naturally set dahi for everyday kitchen needs.',
    image: '/shop/dairy-milk-dahi.jpg'
  },
  {
    name: 'Desi Ghee & Butter',
    category: 'Dairy Products',
    tag: 'Pure Quality',
    desc: 'Aromatic desi ghee and fresh white butter prepared with traditional care.',
    image: '/shop/dairy-ghee-butter.jpg'
  },
  {
    name: 'Fresh Cream & Chhena',
    category: 'Dairy Products',
    tag: 'Made to Order',
    desc: 'Fresh dairy cream and soft chhena available for desserts and special recipes.',
    image: '/shop/dairy-cream-chhena.jpg'
  },

  // Snacks & Chai
  {
    name: 'Hot Crispy Samosa',
    category: 'Snacks & Chai',
    tag: 'Evening Favorite',
    desc: 'Golden flaky samosas stuffed with spiced potatoes, served with mint & sweet chutneys.',
    image: '/shop/snacks-samosa.jpg'
  },
  {
    name: 'Mix Pakodi (Pakora)',
    category: 'Snacks & Chai',
    tag: 'Served Hot',
    desc: 'Crispy assortment of potato, onion, paneer, and seasonal vegetable pakodis.',
    image: '/shop/snacks-pakodi.jpg'
  },
  {
    name: 'Special Masala & Kulhad Chai',
    category: 'Snacks & Chai',
    tag: 'Must Try',
    desc: 'Strong, aromatic ginger-cardamom chai brewed fresh and served piping hot.',
    image: '/shop/snacks-chai.jpg'
  },
  {
    name: 'Bread Pakoda & Kachori',
    category: 'Snacks & Chai',
    tag: 'Fresh Batch',
    desc: 'Crispy stuffed bread pakoda and flaky spiced kachori paired with tangy chutney.',
    image: '/shop/snacks.jpg'
  },

  // Fast Food & Chaat
  {
    name: 'Veg Chowmein',
    category: 'Fast Food & Chaat',
    tag: 'Bestseller',
    desc: 'Wok-tossed noodles with crunchy vegetables, garlic, and signature street-style sauces.',
    image: '/shop/fastfood-chowmein.jpg'
  },
  {
    name: 'Special Chaat & Aloo Tikki',
    category: 'Fast Food & Chaat',
    tag: 'Popular',
    desc: 'Crispy spiced tikki topped with curd, sweet-tangy chutneys, and crunchy sev.',
    image: '/shop/fastfood-chaat-tikki.jpg'
  },
  {
    name: 'Crispy Pani Puri (Golgappe)',
    category: 'Fast Food & Chaat',
    tag: 'Street Classic',
    desc: 'Crunchy puris filled with spiced potato mix and chilled spicy mint & tamarind water.',
    image: '/shop/fastfood-panipuri.jpg'
  },
  {
    name: 'Veg Manchurian',
    category: 'Fast Food & Chaat',
    tag: 'Dry / Gravy',
    desc: 'Crispy vegetable balls tossed in savory Indo-Chinese garlic-soy sauce.',
    image: '/shop/fastfood-manchurian.jpg'
  },
  {
    name: 'Steamed & Fried Momos',
    category: 'Fast Food & Chaat',
    tag: 'Hot & Spicy',
    desc: 'Juicy veg momos served piping hot with fiery red garlic chutney and mayonnaise.',
    image: '/shop/fastfood-momos.jpg'
  },
  {
    name: 'Crispy French Fries',
    category: 'Fast Food & Chaat',
    tag: 'Kids Favorite',
    desc: 'Golden salted or masala-dusted crispy potato fries made fresh to order.',
    image: '/shop/fastfood-fries.jpg'
  },
  {
    name: 'Chilli Potato',
    category: 'Fast Food & Chaat',
    tag: 'Spicy Hit',
    desc: 'Crunchy glazed potato fingers tossed with capsicum, onions, sesame, and chilli sauce.',
    image: '/shop/fastfood-chilli-potato.jpg'
  },
  {
    name: 'Veg Fried Rice & More',
    category: 'Fast Food & Chaat',
    tag: 'Freshly Made',
    desc: 'Flavorful wok-tossed fried rice and rotating daily fast-food specials.',
    image: '/shop/fastfood.jpg'
  }
];

const FILTER_OPTIONS = ['All', ...SHOP_CATEGORIES.map((c) => c.id)];

export function ShopHighlightSection({ onOpenShop }) {
  return (
    <section className="section shop-highlight-section">
      <div className="container text-center">
        <div className="shop-highlight-header">
          <div className="shop-badge">
            <span className="shop-badge-dot"></span>
            Now Open • Shop &amp; Restaurant
          </div>
          <h2 className="section-title">Yadav Sweets &amp; Caterers</h2>
          <p className="section-subtitle" style={{ marginBottom: '0.75rem' }}>
            Fresh Sweets • Pure Dairy • Snacks &amp; Chai • Fast Food &amp; Chaat
          </p>
          <p className="shop-highlight-desc">
            Along with our royal catering services, visit our new shop for freshly made sweets, pure paneer, khoya, green matar, crispy samosa-pakodi, masala chai, and delicious fast food every day.
          </p>
          <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--secondary-color)', fontWeight: 600 }}>
            <MapPin size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
            Bhagatganj Chauraha, Malhipur, Gonda (UP) 271305
          </p>
        </div>

        <div className="shop-cat-grid">
          {SHOP_CATEGORIES.map((cat) => {
            const count = SHOP_ITEMS.filter((item) => item.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                className="shop-cat-card"
                onClick={() => onOpenShop(cat.id)}
              >
                <div className="shop-cat-img-wrap">
                  <img src={cat.image} alt={cat.title} loading="lazy" decoding="async" className="shop-cat-img" />
                  <span className="shop-cat-count">{count} Items</span>
                </div>
                <div className="shop-cat-body">
                  <h3 className="shop-cat-title">{cat.title}</h3>
                  <p className="shop-cat-items">{cat.shortDesc}</p>
                  <span className="shop-cat-link">
                    Explore Items <ArrowRight size={16} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="shop-highlight-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onOpenShop('All')}
          >
            <ShoppingBag size={18} />
            Explore Full Shop Menu
            <ArrowRight size={18} />
          </button>
          <a
            href={getWhatsAppUrl("Hello Yadav Sweets & Caterers! I would like to know about your shop items and today's rates.")}
            target="_blank"
            rel="noopener noreferrer"
            className="shop-whatsapp-btn"
          >
            <WhatsAppIcon size={18} />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function ShopPage({ initialCategory = 'All', handleNavClick }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'All');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = SHOP_CATEGORIES.filter(
    (cat) => selectedCategory === 'All' || cat.id === selectedCategory
  );

  const filterItemsForCategory = (catId) =>
    SHOP_ITEMS.filter((item) => {
      if (item.category !== catId) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.desc.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery)
      );
    });

  const totalMatches = visibleCategories.reduce(
    (sum, cat) => sum + filterItemsForCategory(cat.id).length,
    0
  );

  return (
    <div className="shop-page-wrapper">
      {/* Shop Header Banner */}
      <section className="shop-hero-banner">
        <div className="container">
          <div className="shop-badge">
            <span className="shop-badge-dot"></span>
            Now Open Daily • Pure Vegetarian
          </div>
          <h1 className="shop-hero-title">Yadav Sweets &amp; Caterers</h1>
          <p className="shop-hero-subtitle">
            SWEETS • DAIRY PRODUCTS • SNACKS &amp; CHAI • FAST FOOD &amp; CHAAT
          </p>
          <p className="shop-hero-desc">
            Fresh sweets, pure paneer, khoya, green matar, hot samosa, pakodi, kulhad chai, and delicious fast food &amp; chaat — available daily for walk-in, takeaway, and bulk party orders.
          </p>
          <div className="shop-trust-row">
            <span className="shop-trust-pill">
              <CheckCircle size={15} /> 100% Pure Veg
            </span>
            <span className="shop-trust-pill">
              <Sparkles size={15} /> Freshly Made Daily
            </span>
            <span className="shop-trust-pill">
              <Clock size={15} /> Morning to Evening
            </span>
            <span className="shop-trust-pill">
              <ShoppingBag size={15} /> Retail &amp; Bulk Orders
            </span>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Category Filters & Search */}
        <div className="shop-controls">
          <div className="shop-filter-tabs" role="tablist" aria-label="Shop categories">
            {FILTER_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`shop-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="shop-search-wrap">
            <Search size={18} className="shop-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search paneer, khoya, samosa, momos, chowmein..."
              className="shop-search-input"
              aria-label="Search shop items"
            />
          </div>
        </div>

        {/* Menu Groups */}
        {totalMatches === 0 ? (
          <div className="shop-empty-state">
            <p style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>
              No items found matching <strong>&ldquo;{searchQuery}&rdquo;</strong>.
            </p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Show All Items
            </button>
          </div>
        ) : (
          visibleCategories.map((cat) => {
            const items = filterItemsForCategory(cat.id);
            if (items.length === 0) return null;

            return (
              <section key={cat.id} className="shop-group-block">
                <div className="shop-group-header">
                  <h2 className="shop-group-title">{cat.title}</h2>
                  <span className="shop-group-note">{cat.groupNote}</span>
                </div>

                <div className="shop-items-grid">
                  {items.map((item) => (
                    <div key={`${cat.id}-${item.name}`} className="shop-item-card">
                      <div className="shop-item-thumb-wrap">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="shop-item-thumb"
                        />
                        <span className="shop-item-tag">{item.tag}</span>
                      </div>
                      <div className="shop-item-content">
                        <div className="shop-item-top">
                          <h3 className="shop-item-name">{item.name}</h3>
                          <span className="shop-veg-mark" title="Pure Vegetarian" aria-label="Pure Vegetarian"></span>
                        </div>
                        <p className="shop-item-desc">{item.desc}</p>
                        <div className="shop-item-footer">
                          <span className="shop-item-rate">Rate on WhatsApp</span>
                          <a
                            href={getWhatsAppUrl(
                              `Hello Yadav Sweets & Caterers! I would like to order / check the price of "${item.name}" (${item.category}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shop-order-mini-btn"
                          >
                            <WhatsAppIcon size={14} /> Order
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })
        )}

        {/* Shop Visit Info & Bulk Order Callout */}
        <div className="shop-info-panel">
          <div>
            <h2 className="section-title" style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>
              Visit Our Shop
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              Visit our shop for fresh sweets, pure dairy products, evening snacks, and fast food — or place your order directly on WhatsApp.
            </p>
            <div className="shop-info-list">
              <div className="shop-info-row">
                <User size={20} className="shop-info-icon" />
                <span><strong>Prop.:</strong> {SHOP_PROPRIETOR}</span>
              </div>
              <div className="shop-info-row">
                <MapPin size={20} className="shop-info-icon" />
                <span>
                  {SHOP_ADDRESS}
                  <br />
                  <small style={{ color: 'var(--text-secondary)' }}>{SHOP_ADDRESS_HINDI} • Plus Code: {SHOP_PLUS_CODE}</small>
                </span>
              </div>
              <div className="shop-info-row">
                <Phone size={20} className="shop-info-icon" />
                <span>+91 9565166899, +91 9565314883</span>
              </div>
              <div className="shop-info-row">
                <Clock size={20} className="shop-info-icon" />
                <span>Open Daily • Morning to Evening (Call/WhatsApp for today&apos;s fresh stock)</span>
              </div>
            </div>
          </div>

          <div className="shop-bulk-box">
            <h3 className="shop-bulk-title">Bulk &amp; Festival Orders</h3>
            <p className="shop-bulk-text">
              Special bulk pricing available for weddings, pujas, birthdays, and festivals on fresh <strong>Paneer, Khoya (Mawa), Green Matar, Mithai Boxes</strong>, and <strong>Samosa-Chaat</strong>.
            </p>
            <div className="shop-bulk-actions">
              <a
                href={getWhatsAppUrl('Hello Yadav Sweets & Caterers! I would like a quote for a bulk order (Paneer / Khoya / Matar / Sweets / Snacks).')}
                target="_blank"
                rel="noopener noreferrer"
                className="shop-whatsapp-btn"
              >
                <WhatsAppIcon size={18} /> WhatsApp Inquiry
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleNavClick('contact')}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Real Shop Photo & Exact Google Map */}
        <div className="shop-location-grid">
          <div className="shop-photo-card">
            <img
              src="/shop/our-shop.jpg"
              alt="Yadav Sweets and Caterers shop at Bhagatganj Chauraha, Malhipur, Gonda"
              loading="lazy"
              decoding="async"
              className="shop-real-photo"
            />
            <div className="shop-photo-caption">
              <strong>Yadav Sweets &amp; Caterers</strong>
              <span>Bhagatganj Chauraha, Malhipur, Gonda</span>
            </div>
          </div>

          <div className="shop-map-card">
            <iframe
              title="Yadav Sweets and Caterers Shop Location Map"
              src={SHOP_MAPS_EMBED}
              className="shop-map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
            <div className="shop-directions-bar">
              <span className="shop-coords-text">
                {SHOP_PLUS_CODE} ({SHOP_LAT}°N, {SHOP_LNG}°E)
              </span>
              <a
                href={SHOP_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shop-directions-btn"
              >
                <Navigation size={15} /> Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
