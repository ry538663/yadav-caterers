import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  UtensilsCrossed,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import './PlatterMenu.css';

const WHATSAPP_NUMBER = '919565166899';

const getWhatsAppUrl = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const PLATTER_MENUS = [
  {
    id: 1,
    title: 'Rs. 600/- Per Plate',
    pricePerPlate: 600,
    subtitle: 'Min 200 Pax • Normal Counter',
    image: '/platter-menu/600-normal.jpg'
  },
  {
    id: 2,
    title: 'Rs. 650/- Per Plate',
    pricePerPlate: 650,
    subtitle: 'Min 400 Pax • LED Counter',
    image: '/platter-menu/650-led.jpg'
  },
  {
    id: 3,
    title: 'Rs. 750/- Per Plate',
    pricePerPlate: 750,
    subtitle: 'Min 400 Pax (LED) / 200 Pax (Normal)',
    image: '/platter-menu/750-led.jpg'
  },
  {
    id: 4,
    title: 'Rs. 850/- Per Plate',
    pricePerPlate: 850,
    subtitle: 'Min 200 Pax • LED Counter',
    image: '/platter-menu/850.jpg'
  },
  {
    id: 5,
    title: 'Rs. 1000/- Per Plate',
    pricePerPlate: 1000,
    subtitle: 'Min 400 Pax • LED Counter',
    image: '/platter-menu/1000.jpg'
  },
  {
    id: 6,
    title: 'Rs. 1200/- Per Plate',
    pricePerPlate: 1200,
    subtitle: 'Min 500 Pax • LED Counter',
    image: '/platter-menu/1200-led.jpg'
  },
  {
    id: 7,
    title: 'Rs. 1500/- Per Plate',
    pricePerPlate: 1500,
    subtitle: 'Min 500 Pax • LED Counter',
    image: '/platter-menu/1500.jpg'
  }
];

function PlatterMenu({ handleNavClick, initialVisibleCount = null, isStandalone = false }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showAll, setShowAll] = useState(!initialVisibleCount);

  const hasToggle = Boolean(initialVisibleCount && PLATTER_MENUS.length > initialVisibleCount);
  const visibleMenus = hasToggle && !showAll ? PLATTER_MENUS.slice(0, initialVisibleCount) : PLATTER_MENUS;
  const remainingCount = PLATTER_MENUS.length - (initialVisibleCount || 0);

  const activeMenu = activeIndex !== null ? PLATTER_MENUS[activeIndex] : null;

  const openModal = (index) => {
    setActiveIndex(index);
    setIsZoomed(false);
  };

  const closeModal = () => {
    setActiveIndex(null);
    setIsZoomed(false);
  };

  const showPrev = () => {
    setActiveIndex((prev) => (prev - 1 + PLATTER_MENUS.length) % PLATTER_MENUS.length);
    setIsZoomed(false);
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % PLATTER_MENUS.length);
    setIsZoomed(false);
  };

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex]);

  return (
    <section className={`platter-section ${isStandalone ? 'platter-standalone' : ''}`} id="platter-menu">
      <div className="platter-header">
        <div className="platter-badge">
          <UtensilsCrossed size={14} /> Per Plate Packages
        </div>
        <h2 className="section-title">Platter Menu</h2>
        <p className="section-subtitle" style={{ marginBottom: 0 }}>
          Our 7 per-plate catering menus (₹600 to ₹1500) — view every full menu card clearly.
        </p>
        <p className="platter-hint">
          Tap or click any menu card to open it in full-screen zoom view.
        </p>
      </div>

      <div className="platter-grid">
        {visibleMenus.map((menu, index) => (
          <article key={menu.id} className="platter-card">
            <div className="platter-card-top">
              <div>
                <span className="platter-num">{menu.subtitle}</span>
                <h3 className="platter-card-title">{menu.title}</h3>
              </div>
              <span className="platter-price-pill">₹{menu.pricePerPlate}/plate</span>
            </div>

            <button
              type="button"
              className="platter-img-btn"
              onClick={() => openModal(index)}
              aria-label={`Open full view of ${menu.title}`}
            >
              <img
                src={menu.image}
                alt={`Yadav Caterers ${menu.title} (${menu.subtitle})`}
                className="platter-img"
                loading="lazy"
                decoding="async"
              />
              <span className="platter-zoom-chip">
                <ZoomIn size={14} /> Full View
              </span>
            </button>

            <div className="platter-card-body">
              <div className="platter-actions">
                <button
                  type="button"
                  className="platter-view-btn"
                  onClick={() => openModal(index)}
                >
                  <ZoomIn size={15} /> Zoom
                </button>
                <a
                  href={getWhatsAppUrl(
                    `Hello Yadav Caterers! I would like to inquire about the "${menu.title}" (${menu.subtitle}) package.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="platter-wa-btn"
                >
                  <WhatsAppIcon size={15} /> WhatsApp
                </a>
                <button
                  type="button"
                  className="platter-book-btn"
                  onClick={() => handleNavClick('booking')}
                >
                  Book Now
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {hasToggle && (
        <div className="platter-more-wrap">
          <button
            type="button"
            className="btn-primary platter-more-btn"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? (
              <>
                Show Less <ChevronUp size={18} />
              </>
            ) : (
              <>
                View More Menus ({remainingCount} More) <ChevronDown size={18} />
              </>
            )}
          </button>
        </div>
      )}

      {activeMenu && (
        <div
          className="platter-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeMenu.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="platter-modal-bar">
            <div className="platter-modal-heading">
              <strong>{activeMenu.title}</strong>
              <span>
                {activeMenu.subtitle} • {activeIndex + 1} / {PLATTER_MENUS.length}
              </span>
            </div>

            <div className="platter-modal-tools">
              <button
                type="button"
                className="platter-icon-btn"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
              >
                {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                <span>{isZoomed ? 'Fit' : 'Zoom'}</span>
              </button>
              <button
                type="button"
                className="platter-icon-btn"
                onClick={closeModal}
                aria-label="Close full menu view"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <button
            type="button"
            className="platter-nav-arrow platter-nav-prev"
            onClick={showPrev}
            aria-label="Previous platter menu"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            className="platter-modal-stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <img
              src={activeMenu.image}
              alt={`Yadav Caterers ${activeMenu.title} full menu`}
              decoding="async"
              className={`platter-modal-img ${isZoomed ? 'zoomed' : ''}`}
              onClick={() => setIsZoomed((z) => !z)}
            />
          </div>

          <button
            type="button"
            className="platter-nav-arrow platter-nav-next"
            onClick={showNext}
            aria-label="Next platter menu"
          >
            <ChevronRight size={22} />
          </button>

          <div className="platter-modal-footer">
            <a
              href={getWhatsAppUrl(
                `Hello Yadav Caterers! I would like to book the "${activeMenu.title}" (${activeMenu.subtitle}) package.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="platter-wa-btn"
            >
              <WhatsAppIcon size={16} /> Inquiry on WhatsApp
            </a>
            <button
              type="button"
              className="platter-book-btn"
              onClick={() => {
                closeModal();
                handleNavClick('booking');
              }}
            >
              Book This Package
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default PlatterMenu;
