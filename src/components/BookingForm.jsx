import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAR_BRANDS, getTodayISO } from '../utils/helpers';
import Button from './Button';

export default function BookingForm() {
  const { services, showToast } = useApp();
  const navigate = useNavigate();
  const [carBrand, setCarBrand] = useState('');
  const [serviceSlug, setServiceSlug] = useState('');
  const [preferredDate, setPreferredDate] = useState('');

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!carBrand || !serviceSlug || !preferredDate) {
      showToast('Please select a car brand, service type, and preferred date.', 'error');
      return;
    }
    const chosen = services.find((s) => s.slug === serviceSlug);
    navigate('/book-service', {
      state: {
        prefillBrand: carBrand,
        prefillServiceSlug: serviceSlug,
        prefillServiceTitle: chosen?.title || '',
        prefillDate: preferredDate,
      },
    });
  };

  return (
    <div className="quick-booking-wrap">
      <div className="container">
        <form className="quick-booking-card" onSubmit={handleQuickSubmit}>
          <div className="quick-booking__title-box">
            <div className="quick-booking__icon">
              <Calendar size={22} />
            </div>
            <div className="quick-booking__heading">
              Book Your
              <br />
              Car Service
            </div>
          </div>

          <div className="quick-field">
            <label htmlFor="qb-brand">Car Brand</label>
            <select
              id="qb-brand"
              className="form-control"
              value={carBrand}
              onChange={(e) => setCarBrand(e.target.value)}
            >
              <option value="">Select Brand</option>
              {CAR_BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div className="quick-field">
            <label htmlFor="qb-service">Service Type</label>
            <select
              id="qb-service"
              className="form-control"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
            >
              <option value="">Select Service</option>
              {services.map((srv) => (
                <option key={srv.id} value={srv.slug}>
                  {srv.title} (₹{srv.price.toLocaleString('en-IN')})
                </option>
              ))}
            </select>
          </div>

          <div className="quick-field">
            <label htmlFor="qb-date">Preferred Date</label>
            <input
              id="qb-date"
              type="date"
              min={getTodayISO()}
              className="form-control"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
            />
          </div>

          <div className="quick-booking__submit">
            <Button type="submit" style={{ height: 44 }}>
              <span>Book Now</span>
              <ArrowRight size={17} />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
