import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu as MenuIcon, Phone, Mail, MapPin, Star, CheckCircle, MessageCircle, Calculator, Utensils, PartyPopper, Briefcase, Tent, Users, Award, Heart, Target, Soup, Sparkles, Palette, Clock, Calendar } from 'lucide-react';
import Footer from './components/Footer';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [guests, setGuests] = useState(100);
  const [platePrice, setPlatePrice] = useState(1200);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const productHeroImages = [
    "/product/AwadhiBiryani.png",
    "/product/DalMakhani.png",
    "/product/ShahiPaneer.png",
    "/product/MixvegAloo.png",
    "/product/MalaiKofta.png",
    "/product/TandooriNaan&Breads.png",
    "/product/LiveChaatCounter.png",
    "/product/RoyalIndianSweets(GulabJamun).png"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 10);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % productHeroImages.length);
    }, 4000);
    return () => clearInterval(heroTimer);
  }, [productHeroImages.length]);

  const services = [
    { 
      title: 'Catering Services', 
      image: '/slide/1.jpeg', 
      items: [
        'Wedding Catering',
        'Birthday Party Catering',
        'Corporate Event Catering',
        'Engagement & Reception Catering',
        'Outdoor & Indoor Catering',
        'Veg & Non-Veg Food Services',
        'Live Food Counters',
        'Buffet Arrangement'
      ] 
    },
    { 
      title: 'Event Management Support', 
      image: '/slide2/11.jpeg', 
      items: [
        'Complete Event Setup',
        'Decoration Coordination',
        'Stage Setup',
        'Seating Arrangement'
      ] 
    },
    { 
      title: 'LED & Lighting Services', 
      image: '/slide2/2.jpeg', 
      items: [
        'LED Wall Booking',
        'DJ Lighting Setup',
        'Decorative Lights',
        'Sound & Display Setup'
      ] 
    },
    { 
      title: 'Hospitality Staff Services', 
      image: '/gallary/event-4.jpeg', 
      items: [
        'Waiter / Waitress Services',
        'Professional Serving Staff',
        'Event Helpers',
        'Uniformed Catering Staff'
      ] 
    },
    { 
      title: 'Tent & Venue Setup', 
      image: '/slide2/17.jpeg', 
      items: [
        'Tent House Arrangement',
        'Dining Table Setup',
        'Chair & Furniture Arrangement',
        'Water & Serving Counters'
      ] 
    },
    { 
      title: 'Special Food Counters', 
      image: '/product/LiveChaatCounter.png', 
      items: [
        'Live Chaat Counter',
        'Tandoor Counter',
        'Sweet Counter',
        'Mocktail & Beverage Counter'
      ] 
    },
    { 
      title: 'Bulk Food Orders', 
      image: '/product/AwadhiBiryani.png', 
      items: [
        'Marriage Functions',
        'School/College Events',
        'Office Parties',
        'Festival Catering'
      ] 
    },
    { 
      title: 'Waitress Services', 
      image: '/gallary/waitress.jpeg', 
      items: [
        'Professional Female Staff',
        'Welcome & Greeting Girls',
        'VIP Event Service',
        'Uniformed Waitresses'
      ] 
    }
  ];

  const sliderImages = [
    "/slide/1.jpeg",
    "/slide/2.jpeg",
    "/slide/3.jpeg",
    "/slide/4.jpeg",
    "/slide/5.jpeg",
    "/slide/6.jpeg",
    "/slide/7.jpeg",
    "/slide/8.jpeg",
    "/slide/9.jpeg",
    "/slide/10.jpeg"
  ];

  const sliderImages2 = [
    "/slide2/1.jpeg",
    "/slide2/2.jpeg",
    "/slide2/3.jpeg",
    "/slide2/4.jpeg",
    "/slide2/5.jpeg",
    "/slide2/6.jpeg",
    "/slide2/7.jpeg",
    "/slide2/8.jpeg",
    "/slide2/9.jpeg",
    "/slide2/10.jpeg",
    "/slide2/11.jpeg",
    "/slide2/12.jpeg",
    "/slide2/13.jpeg",
    "/slide2/14.jpeg",
    "/slide2/15.jpeg",
    "/slide2/16.jpeg",
    "/slide2/17.jpeg"
  ];

  const productsList = [
    {
      name: "Shahi Paneer",
      desc: "Rich, creamy, and aromatic paneer cooked in a royal tomato-cashew gravy.",
      image: "/product/ShahiPaneer.png"
    },
    {
      name: "Dal Makhani",
      desc: "Slow-cooked black lentils simmered overnight with fresh cream and butter.",
      image: "/product/DalMakhani.png"
    },
    {
      name: "Awadhi Biryani",
      desc: "Fragrant basmati rice cooked with authentic Awadhi spices and saffron.",
      image: "/product/AwadhiBiryani.png"
    },
    {
      name: "Mix Veg & Jeera Aloo",
      desc: "Perfectly roasted potatoes and mixed vegetables tossed with roasted cumin seeds and spices.",
      image: "/product/MixvegAloo.png"
    },
    {
      name: "Malai Kofta",
      desc: "Melt-in-your-mouth paneer dumplings in a rich, creamy white gravy.",
      image: "/product/MalaiKofta.png"
    },
    {
      name: "Tandoori Naan & Breads",
      desc: "Soft, fluffy Indian breads baked in a traditional tandoor, brushed with butter.",
      image: "/product/TandooriNaan&Breads.png"
    },
    {
      name: "Live Chaat Counter",
      desc: "Live counter serving crispy puris, tikki, and tangy street-style snacks.",
      image: "/product/LiveChaatCounter.png"
    },
    {
      name: "Royal Indian Sweets",
      desc: "Warm Gulab Jamuns, Rasmalai, and premium sweets to complete your feast.",
      image: "/product/RoyalIndianSweets(GulabJamun).png"
    }
  ];

  const testimonials = [
    { name: 'Rahul & Priya', event: 'Wedding', rating: 5, text: 'Yadav Caterers made our wedding unforgettable! The Awadhi Biryani was an absolute hit.' },
    { name: 'Amit Singh', event: 'Corporate Event', rating: 5, text: 'Highly professional team. The food presentation and taste were both top-notch.' },
    { name: 'Sneha Verma', event: 'Birthday Party', rating: 4, text: 'Great service and delicious vegetarian options. Everyone loved the starters.' }
  ];

  const handleNavClick = (page) => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-logo" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
            <span className="yadav">Yadav</span>
            <span className="caterers">Caterers</span>
          </div>

          <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className={`nav-link ${activePage === 'home' ? 'active' : ''}`}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }} className={`nav-link ${activePage === 'about' ? 'active' : ''}`}>About Us</a>
            <a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('services'); }} className={`nav-link ${activePage === 'services' ? 'active' : ''}`}>Services</a>
            <a href="#menu" onClick={(e) => { e.preventDefault(); handleNavClick('menu'); }} className={`nav-link ${activePage === 'menu' ? 'active' : ''}`}>Menu</a>
            <a href="#gallery" onClick={(e) => { e.preventDefault(); handleNavClick('gallery'); }} className={`nav-link ${activePage === 'gallery' ? 'active' : ''}`}>Gallery</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }} className={`nav-link ${activePage === 'contact' ? 'active' : ''}`}>Contact</a>
          </div>

          <div className="nav-btn-container">
            <button className="btn-primary" onClick={() => handleNavClick('booking')}>
              Book Now
            </button>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <MenuIcon size={24} />
          </button>
        </div>
      </nav>

      {/* Dynamic Page Content */}
      <div style={{ paddingTop: '80px', minHeight: 'calc(100vh - 350px)' }}>

        {/* HOME PAGE */}
        {activePage === 'home' && (
          <>
            <section className="hero" style={{ paddingTop: 0 }}>
              {productHeroImages.map((src, index) => (
                <div 
                  key={`hero-bg-${index}`}
                  className="hero-bg" 
                  style={{ 
                    backgroundImage: `url('${src}')`,
                    opacity: index === currentHeroSlide ? 1 : 0,
                    transition: 'opacity 1s ease-in-out'
                  }}
                ></div>
              ))}
              <div className="hero-overlay"></div>
              <div className="container hero-content">
                <h1 className="hero-tagline">Swad Nawabo Wala</h1>
                <h2 className="hero-title">Royal Lucknowi<br />Hospitality</h2>
                <p className="hero-description">
                  Experience the authentic taste of Awadh with our premium catering services for weddings, events, and celebrations.
                </p>
                <button className="btn-primary" style={{ fontSize: '1.125rem' }} onClick={() => handleNavClick('booking')}>
                  Book Your Event <ArrowRight size={20} />
                </button>
              </div>
            </section>

            <section className="section bg-cream" style={{ padding: '6rem 0' }}>
              <div className="container">
                <div className="about-grid">
                  <div className="about-content">
                    <h2 className="page-title text-left" style={{ marginBottom: '1.5rem' }}>
                      Best Catering Service in Lucknow & Gonda
                    </h2>
                    <p className="section-text text-left" style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
                      Welcome to Yadav Caterers, where tradition meets excellence. For over 25 years, we have been serving the people of Lucknow with authentic Awadhi cuisine and exceptional hospitality.
                    </p>
                    <p className="section-text text-left" style={{ marginBottom: '2.5rem', fontSize: '1.125rem' }}>
                      Our expert chefs bring the rich flavors of royal kitchens to your celebrations, ensuring every dish is a masterpiece and every event is memorable.
                    </p>
                    <div className="text-left">
                      <button className="btn-secondary" onClick={() => handleNavClick('about')}>Learn More About Us</button>
                    </div>
                  </div>

                  <div className="about-image-slider">
                    {sliderImages.map((src, index) => (
                      <img
                        key={`slide-${index}`}
                        src={src}
                        alt={`Catering view ${index + 1}`}
                        className={`fade-slide-image ${index === currentSlide ? 'active' : ''}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Our Catering Services Section (Third Section) */}
            <section className="section bg-light-cream">
              <div className="container text-center">
                <h2 className="section-title">Our Catering Services</h2>
                <p className="section-subtitle">PERFECT FOR EVERY OCCASION</p>
                <div className="grid-4" style={{ marginTop: '3rem' }}>
                  {services.map((service, index) => (
                    <div key={index} className="service-card" style={{ padding: '2rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'left' }}>
                      <div className="service-image-container" style={{ width: '100%', height: '200px', borderRadius: '0.5rem', overflow: 'hidden', marginBottom: '1.5rem' }}>
                        <img src={service.image} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <h3 className="service-title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>{service.title}</h3>
                      <ul className="service-list" style={{ color: 'var(--text-secondary)', lineHeight: '1.8', listStyleType: 'none', padding: 0, margin: 0 }}>
                        {service.items.map((item, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <CheckCircle size={16} style={{ color: 'var(--primary-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="section">
              <div className="container text-center">
                <h2 className="section-title">Our LEDs Counters</h2>
                <p className="section-subtitle">Glimpses of our premium catering setups and culinary excellence.</p>

                {/* Infinite Horizontal Image Slider */}
                <div className="image-slider-container">
                  <div className="image-slider-track">
                    {/* First set of images */}
                    {sliderImages2.map((src, index) => (
                      <img key={`sv-img1-${index}`} src={src} alt={`Service Setup ${index + 1}`} className="slider-image" />
                    ))}
                    {/* Second set for infinite scroll effect */}
                    {sliderImages2.map((src, index) => (
                      <img key={`sv-img2-${index}`} src={src} alt={`Service Setup ${index + 1} dup`} className="slider-image" />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="section bg-cream">
              <div className="container">
                <div className="text-center" style={{ marginBottom: '3rem' }}>
                  <h2 className="section-title">Our Products</h2>
                  <p className="section-subtitle">Explore our exquisite food offerings and delicacies</p>
                </div>

                <div className="grid-4">
                  {productsList.map((item, index) => (
                    <div key={`product-${index}`} className="product-card">
                      <div className="product-img-container">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="product-img"
                        />
                      </div>
                      <div className="product-info">
                        <h3 className="product-title">{item.name}</h3>
                        <p className="product-desc">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ABOUT US PAGE */}
        {activePage === 'about' && (
          <div className="bg-cream" style={{ paddingBottom: '4rem' }}>
            <section className="section" style={{ paddingBottom: '2rem' }}>
              <div className="container">
                <h2 className="page-title text-center" style={{ marginBottom: '0.5rem' }}>About Yadav Caterers</h2>
                <p className="section-subtitle text-center" style={{ letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4rem' }}>TRADITION • QUALITY • EXCELLENCE</p>

                <div className="about-grid about-grid-large-gap">
                  <div className="about-image-wrapper">
                    <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80" alt="Our Chefs" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="about-content" style={{ padding: '2rem 0' }}>
                    <h3 style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>Our Story</h3>
                    <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                      Established in 2003, Yadav Caterers began as a small family business with a passion for authentic Awadhi cuisine and a commitment to exceptional hospitality. Over the past 25 years, we have grown to become Lucknow's most trusted name in premium catering services.
                    </p>
                    <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                      Our journey started in the heart of Hazratganj, where we learned the art of traditional cooking from master chefs who had served in royal kitchens. Today, we bring that same royal experience to every event we cater, whether it's an intimate family gathering or a grand wedding celebration.
                    </p>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                      What sets us apart is our unwavering dedication to quality, authenticity, and customer satisfaction. Every dish is prepared with the finest ingredients and cooked to perfection by our team of expert chefs.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats Section */}
            <section className="container" style={{ marginBottom: '4rem' }}>
              <div className="grid-4">
                <div className="service-card text-center" style={{ padding: '2rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                  <Award size={40} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem' }} />
                  <h3 style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>25+</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Years Experience</p>
                </div>
                <div className="service-card text-center" style={{ padding: '2rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                  <Users size={40} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem' }} />
                  <h3 style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>10,000+</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Events Catered</p>
                </div>
                <div className="service-card text-center" style={{ padding: '2rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                  <Heart size={40} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem' }} />
                  <h3 style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>50+</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Expert Chefs</p>
                </div>
                <div className="service-card text-center" style={{ padding: '2rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                  <Target size={40} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem' }} />
                  <h3 style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>100%</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Client Satisfaction</p>
                </div>
              </div>
            </section>

            {/* Mission & Vision */}
            <section className="container" style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                <div style={{ padding: '3rem', background: 'var(--light-cream)', borderRadius: '1rem', border: '1px solid rgba(217,119,6,0.1)' }}>
                  <h3 style={{ fontSize: '1.75rem', color: 'var(--secondary-color)', marginBottom: '1rem' }}>Our Mission</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                    To deliver exceptional catering experiences that blend traditional Awadhi flavors with modern culinary innovation. We strive to make every event memorable through impeccable service, authentic cuisine, and attention to detail that exceeds our clients' expectations.
                  </p>
                </div>
                <div style={{ padding: '3rem', background: 'var(--light-cream)', borderRadius: '1rem', border: '1px solid rgba(217,119,6,0.1)' }}>
                  <h3 style={{ fontSize: '1.75rem', color: 'var(--secondary-color)', marginBottom: '1rem' }}>Our Vision</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                    To be recognized as North India's premier catering service, preserving and promoting the rich culinary heritage of Awadh while setting new standards for quality, hygiene, and customer satisfaction in the catering industry.
                  </p>
                </div>
              </div>
            </section>

            {/* Specialties */}
            <section className="container">
              <div style={{ padding: '3rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <h3 className="text-center" style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '3rem' }}>Our Specialties</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', textAlign: 'center' }}>
                  <div>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary-color)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                      <Soup size={30} />
                    </div>
                    <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Authentic Awadhi Cuisine</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Traditional recipes passed down through generations</p>
                  </div>
                  <div>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary-color)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                      <Sparkles size={30} />
                    </div>
                    <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Customizable Menus</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Tailored to your preferences and dietary needs</p>
                  </div>
                  <div>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary-color)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                      <Palette size={30} />
                    </div>
                    <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Elegant Presentation</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Beautiful buffet setups and table arrangements</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SERVICES PAGE */}
        {activePage === 'services' && (
          <section className="section">
            <div className="container">
              <h2 className="section-title text-center">Our Premium Services</h2>
              <p className="section-subtitle text-center" style={{ marginBottom: '3rem' }}>Tailored catering solutions for every special occasion.</p>
              <div className="grid-4">
                {services.map((service, index) => (
                  <div key={index} className="service-card">
                    <div className="service-image-container" style={{ width: '100%', height: '200px', borderRadius: '0.5rem', overflow: 'hidden', marginBottom: '1.5rem' }}>
                      <img src={service.image} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h3 className="service-title" style={{ marginBottom: '1.5rem' }}>{service.title}</h3>
                    <ul className="service-list" style={{ color: 'var(--text-secondary)', lineHeight: '1.8', listStyleType: 'none', padding: 0, margin: 0, textAlign: 'left' }}>
                      {service.items.map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                          <CheckCircle size={18} style={{ color: 'var(--primary-color)', flexShrink: 0, marginTop: '0.2rem' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* MENU PAGE */}
        {activePage === 'menu' && (
          <section className="section bg-cream">
            <div className="container">
              <div className="text-center" style={{ marginBottom: '3rem' }}>
                <h2 className="section-title">Our Complete Menu</h2>
                <p className="section-subtitle">Explore our wide variety of dishes and packages.</p>
              </div>

              <div className="pdf-container" style={{ position: 'relative', width: '100%', height: '800px', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
                <iframe
                  src="https://drive.google.com/file/d/1mDl4PMmxZo0_rg2xP-vXvNME7bZ7zse2/preview"
                  width="100%"
                  height="100%"
                  allow="autoplay"
                  title="Yadav Caterers Menu"
                  style={{ border: 'none' }}
                ></iframe>
              </div>

              <div className="text-center">
                <a href="https://drive.google.com/file/d/1mDl4PMmxZo0_rg2xP-vXvNME7bZ7zse2/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none' }}>
                  View / Download Full Menu
                </a>
              </div>
            </div>
          </section>
        )}

        {/* GALLERY PAGE */}
        {activePage === 'gallery' && (
          <section className="section bg-cream" style={{ minHeight: '60vh' }}>
            <div className="container">
              <h2 className="page-title text-center" style={{ marginBottom: '0.5rem' }}>Event Gallery</h2>
              <p className="section-subtitle text-center" style={{ letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '3rem' }}>MOMENTS WE'VE MADE MEMORABLE</p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
                {['All', 'Wedding', 'Corporate', 'Birthday', 'Other'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`filter-btn ${galleryFilter === cat ? 'active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="gallery-grid">
                {(() => {
                  let start = 1, count = 42;
                  if (galleryFilter === 'Wedding') { start = 1; count = 15; }
                  else if (galleryFilter === 'Corporate') { start = 16; count = 10; }
                  else if (galleryFilter === 'Birthday') { start = 26; count = 10; }
                  else if (galleryFilter === 'Other') { start = 36; count = 7; }

                  return Array.from({ length: count }, (_, i) => {
                    const imgIndex = start + i;
                    return (
                      <div key={`gallery-${imgIndex}`} style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', height: '250px', cursor: 'pointer' }}>
                        <img 
                          src={`/gallary/event-${imgIndex}.jpeg`} 
                          alt={`${galleryFilter} Event ${i + 1}`} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} 
                          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          </section>
        )}

        {/* BOOKING PAGE */}
        {activePage === 'booking' && (
          <section className="section bg-cream" style={{ minHeight: '80vh', padding: '4rem 0' }}>
            <div className="container">
              <h2 className="page-title text-center" style={{ marginBottom: '0.5rem' }}>Book Your Event</h2>
              <p className="section-subtitle text-center" style={{ letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '3rem' }}>LET'S MAKE IT MEMORABLE</p>

              <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', padding: '3rem', borderRadius: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <form className="form-grid">
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Full Name *</label>
                    <input type="text" placeholder="Enter your full name" style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Email Address *</label>
                    <input type="email" placeholder="your.email@example.com" style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Phone Number *</label>
                    <input type="tel" placeholder="+91 98765 43210" style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={16} style={{ color: 'var(--primary-color)' }} /> Event Date *
                    </label>
                    <input type="date" style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', color: 'var(--text-color)' }} />
                  </div>

                  <div className="form-full" style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={16} style={{ color: 'var(--primary-color)' }} /> Event Location *
                    </label>
                    <input type="text" placeholder="Enter event venue address" style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Users size={16} style={{ color: 'var(--primary-color)' }} /> Number of Guests *
                    </label>
                    <input type="number" placeholder="e.g., 100" style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Event Type *</label>
                    <select style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', background: '#fff', color: 'var(--text-secondary)' }}>
                      <option value="">Select event type</option>
                      <option value="wedding">Wedding</option>
                      <option value="corporate">Corporate</option>
                      <option value="birthday">Birthday</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-full" style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Select Package</label>
                    <select style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', background: '#fff', color: 'var(--text-secondary)' }}>
                      <option value="">Choose a package (optional)</option>
                      <option value="standard-veg">Standard Veg (₹800/plate)</option>
                      <option value="premium-veg">Premium Veg (₹1200/plate)</option>
                      <option value="standard-non-veg"> Pro Veg (₹1500/plate)</option>
                      <option value="royal-awadhi">Royal Awadhi Veg (₹2000/plate)</option>
                    </select>
                  </div>

                  <div className="form-full" style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Additional Message</label>
                    <textarea rows="4" placeholder="Any special requirements or preferences..." style={{ padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', resize: 'vertical' }}></textarea>
                  </div>

                  <div className="form-full" style={{ marginTop: '1rem' }}>
                    <button type="button" className="btn-primary" style={{ width: '100%', borderRadius: '2rem', padding: '1rem', fontSize: '1.1rem', fontWeight: '500' }}>Submit Booking Request</button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}

        {/* CONTACT PAGE */}
        {activePage === 'contact' && (
          <section className="section bg-cream">
            <div className="container">
              <h2 className="page-title text-center" style={{ marginBottom: '0.5rem' }}>Contact Us</h2>
              <p className="section-subtitle text-center" style={{ letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4rem' }}>WE'D LOVE TO HEAR FROM YOU</p>

              <div className="contact-grid" style={{ marginBottom: '4rem' }}>
                {/* Left Column: Info */}
                <div>
                  <h3 style={{ fontSize: '2rem', color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>Get in Touch</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>
                    Have questions about our services or want to discuss your upcoming event? We're here to help! Reach out to us through any of the following channels.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', background: '#fff', borderRadius: '1rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <Phone style={{ color: 'var(--primary-color)' }} size={24} />
                      <div>
                        <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>Phone</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>+91 9565166899, +91 9565314883</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', background: '#fff', borderRadius: '1rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <Mail style={{ color: 'var(--primary-color)' }} size={24} />
                      <div>
                        <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>Email</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>yadavcaterers2003@gmail.com</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', background: '#fff', borderRadius: '1rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <MapPin style={{ color: 'var(--primary-color)' }} size={24} />
                      <div>
                        <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>Address</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>Rajajipuram, Lucknow & Bakhrauli, Gonda</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', background: '#fff', borderRadius: '1rem', border: '1px solid rgba(0,0,0,0.05)' }}>
                      <Clock style={{ color: 'var(--primary-color)' }} size={24} />
                      <div>
                        <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.25rem', fontSize: '1.1rem' }}>Business Hours</h4>
                        <p style={{ color: 'var(--text-secondary)' }}>Mon - Sun: 9:00 AM - 9:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Form */}
                <div style={{ padding: '3rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ fontSize: '1.75rem', color: 'var(--secondary-color)', marginBottom: '2rem' }}>Send Us a Message</h3>
                  <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)', fontWeight: '500' }}>Your Name *</label>
                      <input type="text" placeholder="Enter your name" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)', fontWeight: '500' }}>Email Address *</label>
                      <input type="email" placeholder="your.email@example.com" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)', fontWeight: '500' }}>Phone Number *</label>
                      <input type="tel" placeholder="+91 98765 43210" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-color)', fontWeight: '500' }}>Your Message *</label>
                      <textarea rows="4" placeholder="Tell us about your event or inquiry..." style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.5rem', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', resize: 'vertical' }}></textarea>
                    </div>
                    <button type="button" className="btn-primary" style={{ width: '100%', marginTop: '1rem', borderRadius: '2rem', padding: '1rem', fontSize: '1rem' }}>Send Message</button>
                  </form>
                </div>
              </div>

              {/* Map */}
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.2834460592!2d80.8024273867687!3d26.84862312297374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be0!2sLucknow%2C+Uttar+Pradesh!5e0!3m2!1sen!2sin!4v1715510000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Yadav Caterers Location"
                ></iframe>
              </div>
            </div>
          </section>
        )}

        {/* SHARED SECTIONS ON HOME */}
        {activePage === 'home' && (
          <>
            <section className="section">
              <div className="container">
                <div className="calculator-wrapper">
                  <div className="calc-content">
                    <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>Estimate Your Event Cost</h2>
                    <p className="section-text" style={{ marginBottom: '2rem' }}>
                      Use our simple price calculator to get an idea of your catering budget.
                    </p>
                    <div className="calc-form">
                      <div className="form-group">
                        <label>Number of Guests</label>
                        <input type="number" value={guests} onChange={(e) => setGuests(Number(e.target.value))} min="10" />
                      </div>
                      <div className="form-group">
                        <label>Price Per Plate (₹)</label>
                        <select value={platePrice} onChange={(e) => setPlatePrice(Number(e.target.value))}>
                          <option value="800">Standard Veg (₹800)</option>
                          <option value="1200">Premium Veg (₹1200)</option>
                          <option value="1500">Standard Non-Veg (₹1500)</option>
                          <option value="2000">Royal Awadhi Non-Veg (₹2000)</option>
                        </select>
                      </div>
                      <div className="calc-result">
                        <span className="result-label">Estimated Cost:</span>
                        <span className="result-value">₹{(guests * platePrice).toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="calc-image">
                    <Calculator size={100} className="text-primary opacity-20" />
                  </div>
                </div>
              </div>
            </section>

            <section className="section bg-cream">
              <div className="container">
                <h2 className="section-title text-center">What Our Clients Say</h2>
                <div className="grid-3">
                  {testimonials.map((testi, index) => (
                    <div key={index} className="testimonial-card">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={18} fill={i < testi.rating ? "var(--primary-color)" : "none"} color="var(--primary-color)" />
                        ))}
                      </div>
                      <p className="testimonial-text">"{testi.text}"</p>
                      <div className="testimonial-author">
                        <h4>{testi.name}</h4>
                        <span className="event-label">{testi.event}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

      </div> {/* End dynamic content wrapper */}

      <Footer handleNavClick={handleNavClick} />

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/919565166899" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={30} color="white" />
      </a>
    </>
  );
}

export default App;
