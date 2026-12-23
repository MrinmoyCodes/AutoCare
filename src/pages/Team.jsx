import { useState } from 'react';
import { Award, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { TEAM_MEMBERS } from '../utils/seedData';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';

const DEPARTMENTS = [
  'All',
  'Expert Mechanics',
  'Senior Technicians',
  'Service Advisors',
  'Workshop Managers',
];

export default function Team() {
  const { settings } = useApp();
  const [filter, setFilter] = useState('All');

  useDocumentTitle(
    `Our Expert Team | ${settings.companyName}`,
    'Meet the certified master mechanics, senior diagnostic technicians, service advisors, and workshop managers at AutoCare.'
  );

  const visibleMembers =
    filter === 'All'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.department === filter);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Our Team' }]} />
          <h1>Meet Our Automotive Experts</h1>
          <p>
            ASE-certified master mechanics, OEM diagnostic specialists, friendly service advisors, and dedicated workshop leaders.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 30 }}>
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setFilter(dept)}
                className={`btn btn-sm ${filter === dept ? 'btn-primary' : 'btn-outline-navy'}`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="team-grid">
            {visibleMembers.map((member) => (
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
                  <p style={{ marginBottom: 10 }}>{member.bio}</p>
                  <span className="badge badge--info" style={{ fontSize: '0.72rem' }}>
                    <Award size={12} /> {member.department}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="promo-banner" style={{ marginTop: 48 }}>
            <div className="promo-banner__left">
              <h3>Put Your Vehicle in Certified Hands</h3>
              <p>Book your periodic service or diagnostic checkup with our master team today.</p>
            </div>
            <div className="promo-banner__center">
              <Button to="/book-service" size="lg">
                Book a Service <ArrowRight size={17} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
