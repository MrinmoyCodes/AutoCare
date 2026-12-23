import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
        <Home size={14} />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ChevronRight size={14} style={{ opacity: 0.6 }} />
            {isLast || !item.to ? (
              <span style={{ color: '#FF8A00', fontWeight: 600 }}>{item.label}</span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
