import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Settings,
  Clock,
  Award,
  Wrench,
  Car,
  Headset,
  Check,
  Users,
  Calendar,
  Star,
  ArrowRight,
  ClipboardCheck,
  Truck,
  Sparkles,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { IMAGES } from '../assets';
import { TEAM_MEMBERS, FAQ_ITEMS } from '../utils/seedData';
import { formatDate } from '../utils/helpers';
import { resolveImageSrc } from '../utils/imageResolver';
import { isValidEmail } from '../utils/validation';
import Button from '../components/Button';
import BookingForm from '../components/BookingForm';
import ServiceCard from '../components/ServiceCard';
import PricingCard from '../components/PricingCard';
import TestimonialSlider from '../components/TestimonialSlider';
import FAQAccordion from '../components/FAQAccordion';
import AnimatedCounter from '../components/AnimatedCounter';
import Reveal from '../components/Reveal';

export default function Home() {
  const {
    services,
    packages,
    testimonials,
    blogPosts,
    settings,
    subscribeNewsletter,
    showToast,
  } = useApp();

  useDocumentTitle(
    `${settings.companyName} – ${settings.tagline} | Trusted Automotive Care`,
    'Expert car servicing, oil & filter changes, brake repair, AC repair, diagnostics, and transparent packages with doorstep pickup & delivery.'
  );

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const publishedBlogs = blogPosts.filter((b) => b.published !== false).slice(0, 3);
  const homeFaqs = FAQ_ITEMS.slice(0, 5);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    const ok = await subscribeNewsletter(newsletterEmail);
    if (ok) setNewsletterEmail('');
  };

  return (
    <>
      {/* 1. Hero Banner */}
      <section className="hero">
        <img
          src={IMAGES.heroWorkshop}
          alt="Certified AutoCare mechanic inspecting a white SUV in a modern service bay"
          className="hero__bg"
        />
        <div className="hero__overlay" aria-hidden="true" />
        <div className="container">
          <div className="hero__content">
            <span className="hero__eyebrow">PROFESSIONAL CAR CARE</span>
            <h1 className="hero__title">Keep Your Car Running Like New</h1>
            <p className="hero__subtitle">
              Expert car servicing, repairs and maintenance for a safer, smoother drive.
            </p>

            <div className="hero__trust">
              <div className="hero__trust-item">
                <div className="hero__trust-icon">
                  <ShieldCheck size={18} />
                </div>
                <span>
                  Certified
                  <br />
                  Technicians
                </span>
              </div>
              <div className="hero__trust-item">
                <div className="hero__trust-icon">
                  <Settings size={18} />
                </div>
                <span>
                  Genuine
                  <br />
                  Parts
                </span>
              </div>
              <div className="hero__trust-item">
                <div className="hero__trust-icon">
                  <Clock size={18} />
                </div>
                <span>
                  On-Time
                  <br />
                  Service
                </span>
              </div>
              <div className="hero__trust-item">
                <div className="hero__trust-icon">
                  <Award size={18} />
                </div>
                <span>
                  Customer
                  <br />
                  Satisfaction
                </span>
              </div>
            </div>

            <div className="hero__ctas">
              <Button to="/book-service" size="lg">
                <span>Book a Service</span>
                <ArrowRight size={18} />
              </Button>
              <Button to="/services" variant="outline-white" size="lg">
                Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Quick Booking Bar */}
      <BookingForm />

      {/* 3. Service Benefits Strip */}
      <section className="benefits-strip" aria-label="Service Benefits">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-item__icon">
                <Wrench size={22} />
              </div>
              <div>
                <h4>Transparent Pricing</h4>
                <p>No hidden charges</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-item__icon">
                <Car size={22} />
              </div>
              <div>
                <h4>Quick Turnaround</h4>
                <p>Get back on road faster</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-item__icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h4>Warranty on Service</h4>
                <p>Peace of mind guaranteed</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-item__icon">
                <Headset size={22} />
              </div>
              <div>
                <h4>Dedicated Support</h4>
                <p>Always here to help</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Services (8 Cards) */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">WHAT WE DO</span>
              <h2 className="section-title">Our Services</h2>
            </div>
            <Link
              to="/services"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 600,
                color: 'var(--navy-primary)',
                fontSize: '0.92rem',
              }}
            >
              <span>View All Services</span>
              <ArrowRight size={17} style={{ color: 'var(--orange-primary)' }} />
            </Link>
          </div>

          <Reveal>
            <div className="services-grid-4">
              {services.slice(0, 8).map((srv) => (
                <ServiceCard key={srv.id} service={srv} variant="compact" />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Why Choose AutoCare & Company Stats */}
      <section className="section why-section">
        <div className="container">
          <div className="why-grid">
            <Reveal>
              <div>
                <span className="eyebrow">WHY CHOOSE AUTOCARE</span>
                <h2 className="section-title">Trusted Car Care for Every Drive</h2>
                <p className="section-subtitle">
                  We combine expert technicians, genuine parts and modern diagnostic equipment to keep your car in top condition.
                </p>
                <ul className="why-list">
                  <li>
                    <span className="why-list__check">
                      <Check size={13} />
                    </span>
                    <span>Experienced &amp; Certified Technicians</span>
                  </li>
                  <li>
                    <span className="why-list__check">
                      <Check size={13} />
                    </span>
                    <span>Genuine &amp; High-Quality Parts</span>
                  </li>
                  <li>
                    <span className="why-list__check">
                      <Check size={13} />
                    </span>
                    <span>Advanced Diagnostic Equipment</span>
                  </li>
                  <li>
                    <span className="why-list__check">
                      <Check size={13} />
                    </span>
                    <span>Service Warranty &amp; Support</span>
                  </li>
                </ul>
                <div style={{ marginTop: 24 }}>
                  <Button to="/about" variant="secondary">
                    Learn More About Us <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </Reveal>

            <div className="why-car-stage">
              <div className="why-car-stripe" aria-hidden="true" />
              <img
                src={IMAGES.whyChooseCar}
                alt="Sleek white sports sedan serviced by AutoCare"
                className="why-car-img"
                loading="lazy"
              />
            </div>

            <Reveal delay={100}>
              <div className="stats-stack">
                <div className="stat-card-row">
                  <div className="stat-card-row__icon">
                    <Users size={22} />
                  </div>
                  <div>
                    <div className="stat-card-row__value">
                      <AnimatedCounter target={10000} suffix="+" />
                    </div>
                    <div className="stat-card-row__label">Happy Customers</div>
                  </div>
                </div>
                <div className="stat-card-row">
                  <div className="stat-card-row__icon">
                    <Wrench size={22} />
                  </div>
                  <div>
                    <div className="stat-card-row__value">
                      <AnimatedCounter target={15} suffix="+" />
                    </div>
                    <div className="stat-card-row__label">Years of Experience</div>
                  </div>
                </div>
                <div className="stat-card-row">
                  <div className="stat-card-row__icon">
                    <Car size={22} />
                  </div>
                  <div>
                    <div className="stat-card-row__value">
                      <AnimatedCounter target={25000} suffix="+" />
                    </div>
                    <div className="stat-card-row__label">Cars Serviced</div>
                  </div>
                </div>
                <div className="stat-card-row">
                  <div className="stat-card-row__icon">
                    <Star size={22} fill="#FF6900" />
                  </div>
                  <div>
                    <div className="stat-card-row__value">
                      <AnimatedCounter target={4.8} decimals={1} suffix="/5" />
                    </div>
                    <div className="stat-card-row__label">Customer Rating</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Seasonal Promotional Banner */}
      <section className="promo-banner-wrap">
        <div className="container">
          <div className="promo-banner">
            <img
              src={IMAGES.promoHeadlight}
              alt="Luxury sedan LED headlight close-up"
              className="promo-banner__bg"
              loading="lazy"
            />
            <div className="promo-banner__left">
              <h3>Seasonal Car Care Offer</h3>
              <p>Complete Car Service Package with Multi-Point Inspection</p>
            </div>
            <div className="promo-banner__center">
              <div className="promo-banner__offer">
                <small>Up to</small>
                <strong>20% OFF</strong>
              </div>
              <Button to="/book-service" state={{ prefillPackageId: 'standard' }}>
                Book Now <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Service Packages (3 Pricing Plans) */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">SERVICE PACKAGES</span>
            <h2 className="section-title">Choose the Right Plan for Your Car</h2>
            <p className="section-subtitle">
              Transparent, value-packed service plans tailored for hatchbacks, sedans, and SUVs.
            </p>
          </div>

          <Reveal>
            <div className="pricing-grid">
              {packages.map((pkg) => (
                <PricingCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </Reveal>

          <div style={{ textAlign: 'center', marginTop: 30 }}>
            <Button to="/pricing" variant="outline-navy">
              Compare All Package Features <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* 8. How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">SIMPLE 4-STEP PROCESS</span>
            <h2 className="section-title">How AutoCare Works</h2>
            <p className="section-subtitle">
              From online scheduling to live workshop tracking and doorstep delivery—completely effortless.
            </p>
          </div>

          <Reveal>
            <div className="steps-grid">
              <div className="step-card">
                <span className="step-card__num">01</span>
                <div className="step-card__icon">
                  <Car size={26} />
                </div>
                <h3>Select Vehicle &amp; Service</h3>
                <p>Choose your car brand, model, and the exact package or repair your vehicle needs.</p>
              </div>
              <div className="step-card">
                <span className="step-card__num">02</span>
                <div className="step-card__icon">
                  <Calendar size={26} />
                </div>
                <h3>Pick Date &amp; Free Pickup</h3>
                <p>Book your preferred time slot with complimentary doorstep pickup &amp; drop-off.</p>
              </div>
              <div className="step-card">
                <span className="step-card__num">03</span>
                <div className="step-card__icon">
                  <ClipboardCheck size={26} />
                </div>
                <h3>Certified Servicing</h3>
                <p>Master technicians work using genuine OEM parts and share live tracking updates.</p>
              </div>
              <div className="step-card">
                <span className="step-card__num">04</span>
                <div className="step-card__icon">
                  <Truck size={26} />
                </div>
                <h3>Quality Check &amp; Delivery</h3>
                <p>40-point final QA inspection, foam wash, and timely delivery right to your door.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Featured Mechanics / Expert Technicians */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">SKILLED SPECIALISTS</span>
              <h2 className="section-title">Meet Our Expert Technicians</h2>
            </div>
            <Link
              to="/team"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 600,
                color: 'var(--navy-primary)',
                fontSize: '0.92rem',
              }}
            >
              <span>View Full Team</span>
              <ArrowRight size={17} style={{ color: 'var(--orange-primary)' }} />
            </Link>
          </div>

          <Reveal>
            <div className="team-grid">
              {TEAM_MEMBERS.map((member) => (
                <article key={member.id} className="team-card">
                  <div className="team-card__img-wrap">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="team-card__img"
                      loading="lazy"
                    />
                    <span className="team-card__exp">{member.experience}</span>
                  </div>
                  <div className="team-card__body">
                    <span className="team-card__role">{member.role}</span>
                    <h3>{member.name}</h3>
                    <p>{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Customer Testimonials Slider */}
      <section className="section">
        <div className="container">
          <TestimonialSlider testimonials={testimonials} />
        </div>
      </section>

      {/* 11. Frequently Asked Questions Accordion */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">GOT QUESTIONS?</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </div>
            <Button to="/faq" variant="outline-navy" size="sm">
              View All FAQs <ArrowRight size={15} />
            </Button>
          </div>
          <FAQAccordion items={homeFaqs} defaultOpenIndex={0} />
        </div>
      </section>

      {/* 12. Latest Automotive Tips & Blog Articles */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">CAR CARE JOURNAL</span>
              <h2 className="section-title">Latest Automotive Tips &amp; Guides</h2>
            </div>
            <Link
              to="/blog"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 600,
                color: 'var(--navy-primary)',
                fontSize: '0.92rem',
              }}
            >
              <span>Read All Articles</span>
              <ArrowRight size={17} style={{ color: 'var(--orange-primary)' }} />
            </Link>
          </div>

          <Reveal>
            <div className="blog-grid-3">
              {publishedBlogs.map((post) => (
                <article key={post.id} className="blog-card">
                  <div className="blog-card__media">
                    <img
                      src={resolveImageSrc(post.image, post.imageKey, IMAGES.blogWorkshop)}
                      alt={post.title}
                      className="blog-card__img"
                      loading="lazy"
                    />
                    <span className="blog-card__badge">{post.category}</span>
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-card__meta">
                      <span>
                        <User size={13} /> {post.author}
                      </span>
                      <span>
                        <Calendar size={13} /> {formatDate(post.date)}
                      </span>
                    </div>
                    <h3>
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`} className="blog-card__readmore">
                      Read Article <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 13. Newsletter Subscription Strip */}
      <section className="newsletter-strip">
        <div className="container newsletter-strip__inner">
          <div className="newsletter-strip__text">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: '#FF8A00', fontWeight: 600, fontSize: '0.82rem', marginBottom: 6 }}>
              <Sparkles size={15} />
              <span>EXCLUSIVE MAINTENANCE ALERTS</span>
            </div>
            <h2>Get Seasonal Service Offers &amp; Car Care Tips</h2>
            <p>Join 10,000+ car owners receiving priority seasonal discounts and maintenance reminders.</p>
          </div>

          <form className="newsletter-strip__form" onSubmit={handleNewsletter}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              aria-label="Subscribe email"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </>
  );
}
