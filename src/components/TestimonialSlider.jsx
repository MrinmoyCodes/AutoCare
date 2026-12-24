import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { resolveImageSrc } from '../utils/imageResolver';
import { IMAGES } from '../assets';

export default function TestimonialSlider({ testimonials = [] }) {
  const activeItems = testimonials.filter((t) => t.enabled !== false);
  const [startIdx, setStartIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth <= 767) setVisibleCount(1);
      else if (window.innerWidth <= 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  useEffect(() => {
    if (activeItems.length <= visibleCount) return undefined;
    const timer = setInterval(() => {
      setStartIdx((prev) => (prev + 1) % activeItems.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeItems.length, visibleCount]);

  if (!activeItems.length) {
    return (
      <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
        No customer reviews published yet.
      </div>
    );
  }

  const count = Math.min(visibleCount, activeItems.length);
  const displayed = [];
  for (let i = 0; i < count; i += 1) {
    displayed.push(activeItems[(startIdx + i) % activeItems.length]);
  }

  const handlePrev = () => {
    setStartIdx((prev) => (prev - 1 + activeItems.length) % activeItems.length);
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 1) % activeItems.length);
  };

  return (
    <div>
      <div
        className="section-header"
        style={{ marginBottom: 28, alignItems: 'center' }}
      >
        <div>
          <span className="eyebrow">CUSTOMER REVIEWS</span>
          <h2 className="section-title">What Our Customers Say</h2>
        </div>
        {activeItems.length > 1 && (
          <div className="testimonials-controls">
            <button
              type="button"
              className="slider-arrow"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              className="slider-arrow"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        )}
      </div>

      <div className="testimonials-grid">
        {displayed.map((item) => (
          <article key={item.id} className="testimonial-card">
            <div className="testimonial-card__top">
              <img
                src={resolveImageSrc(item.avatar, item.imageKey, IMAGES.customer1)}
                alt={item.name}
                className="testimonial-card__avatar"
                loading="lazy"
              />
              <div>
                <div className="testimonial-card__name">{item.name}</div>
                {item.vehicle && <div className="testimonial-card__car">{item.vehicle}</div>}
                <div className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < (item.rating || 5) ? '#FF6900' : 'none'}
                      stroke="#FF6900"
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
          </article>
        ))}
      </div>

      {activeItems.length > 1 && (
        <div className="slider-dots">
          {activeItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`slider-dot ${idx === startIdx ? 'active' : ''}`}
              onClick={() => setStartIdx(idx)}
              aria-label={`View review ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
