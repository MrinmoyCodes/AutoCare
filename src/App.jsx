import { Routes, Route } from 'react-router-dom';
import { useApp } from './context/AppContext';
import ToastContainer from './components/Toast';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import Pricing from './pages/Pricing';
import BookService from './pages/BookService';
import Contact from './pages/Contact';
import Team from './pages/Team';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import FAQ from './pages/FAQ';
import TrackBooking from './pages/TrackBooking';
import BookingConfirmation from './pages/BookingConfirmation';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

// Admin Pages
import Dashboard from './admin/Dashboard';
import ManageBookings from './admin/ManageBookings';
import ManageServices from './admin/ManageServices';
import ManageCustomers from './admin/ManageCustomers';
import ManageTestimonials from './admin/ManageTestimonials';
import ManageBlog from './admin/ManageBlog';
import Settings from './admin/Settings';

export default function App() {
  const { toasts, removeToast } = useApp();

  return (
    <>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <Routes>
        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="bookings" element={<ManageBookings />} />
          <Route path="services" element={<ManageServices />} />
          <Route path="customers" element={<ManageCustomers />} />
          <Route path="testimonials" element={<ManageTestimonials />} />
          <Route path="blog" element={<ManageBlog />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Public Website Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/book-service" element={<BookService />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<Team />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/track-booking" element={<TrackBooking />} />
          <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
