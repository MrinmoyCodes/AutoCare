import {
  ShieldCheck,
  Target,
  Eye,
  Award,
  Check,
  Wrench,
  Users,
  Car,
  Star,
  ArrowRight,
  Cpu,
  Gauge,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { IMAGES } from '../assets';
import { TEAM_MEMBERS } from '../utils/seedData';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';
import AnimatedCounter from '../components/AnimatedCounter';
import TestimonialSlider from '../components/TestimonialSlider';
import Reveal from '../components/Reveal';

export default function About() {
  const { settings, testimonials } = useApp();

  useDocumentTitle(
    `About Us | ${settings.companyName}`,
    'Learn about AutoCare — our story, mission, certified automotive technicians, modern multi-bay workshop, and commitment to transparent car servicing.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'About Us' }]} />
          <h1>About {settings.companyName}</h1>
          <p>
            Redefining car servicing and repair with dealership-grade precision, transparent upfront pricing, and genuine customer care.
          </p>
        </div>
      </section>

      {/* Company Intro & Story */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
              gap: 36,
              alignItems: 'center',
            }}
          >
            <div>
              <span className="eyebrow">OUR STORY &amp; HERITAGE</span>
              <h2 className="section-title">15+ Years of Automotive Excellence</h2>
              <p className="section-subtitle" style={{ marginTop: 14, lineHeight: 1.75 }}>
                Founded in 2011, {settings.companyName} started with a simple frustration shared by thousands of car owners: dealership servicing was overpriced and impersonal, while local garages lacked diagnostic tooling and warranty transparency.
              </p>
              <p style={{ color: 'var(--text-muted)', marginTop: 14, fontSize: '0.95rem', lineHeight: 1.75 }}>
                Today, our multi-bay flagship workshop in {settings.city} blends factory-trained master technicians, dealer-level OBD-II diagnostic suites, and 100% genuine OEM parts—delivering peace of mind for every drive.
              </p>
              <div style={{ display: 'flex', gap: 14, marginTop: 24, flexWrap: 'wrap' }}>
                <Button to="/book-service">
                  Book a Service <ArrowRight size={17} />
                </Button>
                <Button to="/services" variant="outline-navy">
                  Explore Services
                </Button>
              </div>
            </div>

            <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img
                src={IMAGES.aboutWorkshop}
                alt="AutoCare multi-bay modern car workshop"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">PURPOSE &amp; VALUES</span>
            <h2 className="section-title">Our Mission &amp; Vision</h2>
          </div>

          <Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24 }}>
              <div className="card">
                <div className="benefit-item__icon" style={{ marginBottom: 16 }}>
                  <Target size={24} />
                </div>
                <h3 style={{ marginBottom: 10 }}>Our Mission</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', lineHeight: 1.7 }}>
                  To deliver honest, rapid, and factory-accurate car servicing backed by digital inspection reports, genuine parts, and reliable turnaround times for every vehicle brand.
                </p>
              </div>

              <div className="card">
                <div className="benefit-item__icon" style={{ marginBottom: 16 }}>
                  <Eye size={24} />
                </div>
                <h3 style={{ marginBottom: 10 }}>Our Vision</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem', lineHeight: 1.7 }}>
                  To become the most trusted independent automotive service network in India, setting the benchmark for preventative maintenance, EV readiness, and customer delight.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="section section--navy">
        <div className="container">
          <div className="benefits-grid">
            <div style={{ textAlign: 'center', padding: 14 }}>
              <Users size={30} style={{ color: '#FF8A00', margin: '0 auto 10px' }} />
              <div style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                <AnimatedCounter target={10000} suffix="+" />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem' }}>Happy Customers</div>
            </div>
            <div style={{ textAlign: 'center', padding: 14 }}>
              <Wrench size={30} style={{ color: '#FF8A00', margin: '0 auto 10px' }} />
              <div style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                <AnimatedCounter target={15} suffix="+" />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem' }}>Years in Operation</div>
            </div>
            <div style={{ textAlign: 'center', padding: 14 }}>
              <Car size={30} style={{ color: '#FF8A00', margin: '0 auto 10px' }} />
              <div style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                <AnimatedCounter target={25000} suffix="+" />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem' }}>Vehicles Serviced</div>
            </div>
            <div style={{ textAlign: 'center', padding: 14 }}>
              <Star size={30} style={{ color: '#FF8A00', margin: '0 auto 10px' }} fill="#FF8A00" />
              <div style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                <AnimatedCounter target={4.8} decimals={1} suffix="/5" />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem' }}>Verified Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop & Facilities + Why Customers Trust Us */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">STATE-OF-THE-ART INFRASTRUCTURE</span>
              <h2 className="section-title">Our Workshop &amp; Facilities</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22 }}>
            <div className="card">
              <Cpu size={28} style={{ color: 'var(--orange-primary)', marginBottom: 12 }} />
              <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>OEM Diagnostic Bays</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Multi-brand Bosch, Launch &amp; dealer-level OBD-II telemetry scanners for fast pin-point ECU fault finding.
              </p>
            </div>
            <div className="card">
              <Gauge size={28} style={{ color: 'var(--orange-primary)', marginBottom: 12 }} />
              <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>3D Laser Alignment Rig</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Optical 4-wheel alignment and computerized spin-balancing stations calibrated for sedans, SUVs, and luxury cars.
              </p>
            </div>
            <div className="card">
              <ShieldCheck size={28} style={{ color: 'var(--orange-primary)', marginBottom: 12 }} />
              <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>Certifications &amp; Warranty</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                ISO 9001:2015 compliant workflows, ASE-certified technicians, and 6-month / 5,000 km workmanship warranty.
              </p>
            </div>
          </div>

          <div className="card" style={{ marginTop: 28, background: 'var(--bg-light)' }}>
            <h3 style={{ marginBottom: 14 }}>Why Customers Trust AutoCare</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
              {[
                'Upfront digital estimates with zero surprise add-ons',
                '100% genuine OEM & OES spare parts with invoices',
                'Real-time 7-stage service progress tracking online',
                'Complimentary doorstep pickup & drop-off service',
              ].map((point) => (
                <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.9rem', fontWeight: 500 }}>
                  <span className="why-list__check">
                    <Check size={13} />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expert Technicians */}
      <section className="section section--light">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">CERTIFIED SPECIALISTS</span>
              <h2 className="section-title">Our Workshop Leadership</h2>
            </div>
            <Button to="/team" variant="outline-navy" size="sm">
              View All Team Members
            </Button>
          </div>
          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.id} className="team-card">
                <div className="team-card__img-wrap">
                  <img src={member.image} alt={member.name} className="team-card__img" loading="lazy" />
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
        </div>
      </section>

      {/* Testimonials & CTA */}
      <section className="section">
        <div className="container">
          <TestimonialSlider testimonials={testimonials} />
        </div>
      </section>

      <section className="promo-banner-wrap">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-banner__left">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#FF8A00', fontWeight: 600, fontSize: '0.84rem', marginBottom: 6 }}>
                <Award size={16} /> EXPERIENCED &amp; CERTIFIED
              </div>
              <h3>Ready to Experience Stress-Free Car Care?</h3>
              <p>Book your slot in under 60 seconds with free doorstep pickup.</p>
            </div>
            <div className="promo-banner__center">
              <Button to="/book-service" size="lg">
                Book a Service Now <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
