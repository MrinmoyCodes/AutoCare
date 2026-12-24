import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Calendar, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatDate } from '../utils/helpers';
import { resolveImageSrc } from '../utils/imageResolver';
import { IMAGES } from '../assets';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';

const POSTS_PER_PAGE = 4;

export default function Blog() {
  const { blogPosts, settings } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useDocumentTitle(
    `Automotive Tips & Blog | ${settings.companyName}`,
    'Read expert maintenance guides, engine diagnostics tips, seasonal checkup checklists, and safety advice from AutoCare.'
  );

  const publishedPosts = useMemo(
    () => blogPosts.filter((p) => p.published !== false),
    [blogPosts]
  );

  const categories = useMemo(() => {
    const cats = Array.from(new Set(publishedPosts.map((p) => p.category).filter(Boolean)));
    return ['All', ...cats];
  }, [publishedPosts]);

  const featuredPost = publishedPosts[0];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedPosts.filter((post) => {
      const catMatch = selectedCategory === 'All' || post.category === selectedCategory;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [publishedPosts, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Blog' }]} />
          <h1>AutoCare Automotive Blog</h1>
          <p>
            Expert insights, maintenance guides, and practical car care advice directly from our workshop floor.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {/* Featured Article */}
          {featuredPost && !searchQuery && selectedCategory === 'All' && safePage === 1 && (
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
                marginBottom: 36,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              }}
            >
              <div style={{ minHeight: 240 }}>
                <img
                  src={resolveImageSrc(featuredPost.image, featuredPost.imageKey, IMAGES.blogWorkshop)}
                  alt={featuredPost.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="blog-article-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span className="eyebrow">FEATURED ARTICLE &bull; {featuredPost.category}</span>
                <h2 style={{ fontSize: '1.55rem', marginBottom: 12 }}>
                  <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: 18 }}>
                  {featuredPost.excerpt}
                </p>
                <div className="blog-card__meta" style={{ marginBottom: 20 }}>
                  <span><User size={14} /> {featuredPost.author}</span>
                  <span><Calendar size={14} /> {formatDate(featuredPost.date)}</span>
                  <span><Clock size={14} /> {featuredPost.readTime || '4 min read'}</span>
                </div>
                <div>
                  <Button to={`/blog/${featuredPost.slug}`}>
                    Read Full Article <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Main Grid + Sidebar */}
          <div className="booking-layout">
            <div>
              {/* Category Filters */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`btn btn-sm ${
                      selectedCategory === cat ? 'btn-primary' : 'btn-outline-navy'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {paginatedPosts.length > 0 ? (
                <>
                  <div className="form-grid-2" style={{ gap: 22 }}>
                    {paginatedPosts.map((post) => (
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
                            <span><User size={13} /> {post.author}</span>
                            <span><Calendar size={13} /> {formatDate(post.date)}</span>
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

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        marginTop: 32,
                      }}
                    >
                      <Button
                        variant="outline-navy"
                        size="sm"
                        disabled={safePage <= 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      >
                        <ChevronLeft size={16} /> Prev
                      </Button>

                      {Array.from({ length: totalPages }).map((_, idx) => {
                        const pageNum = idx + 1;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => setCurrentPage(pageNum)}
                            className={`btn btn-sm ${
                              safePage === pageNum ? 'btn-primary' : 'btn-outline-navy'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <Button
                        variant="outline-navy"
                        size="sm"
                        disabled={safePage >= totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      >
                        Next <ChevronRight size={16} />
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
                  <h3 style={{ marginBottom: 8 }}>No Articles Found</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
                    Try adjusting your search keywords or selecting another category.
                  </p>
                  <Button
                    variant="outline-navy"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="card">
                <h3 style={{ fontSize: '1.08rem', marginBottom: 12 }}>Search Articles</h3>
                <div style={{ position: 'relative' }}>
                  <Search
                    size={16}
                    style={{
                      position: 'absolute',
                      left: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                    }}
                  />
                  <input
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: 36 }}
                    placeholder="Search car care topics..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    aria-label="Search blog articles"
                  />
                </div>
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1.08rem', marginBottom: 14 }}>Recent Articles</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {publishedPosts.slice(0, 4).map((post) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.slug}`}
                      style={{
                        display: 'flex',
                        gap: 12,
                        alignItems: 'center',
                        paddingBottom: 12,
                        borderBottom: '1px solid var(--border-color)',
                      }}
                    >
                      <img
                        src={resolveImageSrc(post.image, post.imageKey, IMAGES.blogWorkshop)}
                        alt={post.title}
                        style={{
                          width: 66,
                          height: 52,
                          borderRadius: 8,
                          objectFit: 'cover',
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--navy-primary)', lineHeight: 1.3 }}>
                          {post.title}
                        </div>
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {formatDate(post.date)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="card" style={{ background: 'var(--navy-primary)', color: '#fff' }}>
                <h3 style={{ color: '#fff', fontSize: '1.15rem', marginBottom: 8 }}>
                  Due for a Periodic Checkup?
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.86rem', marginBottom: 16 }}>
                  Book a Standard or Premium service package with free pickup &amp; drop-off.
                </p>
                <Button to="/book-service" block>
                  Book a Service <ArrowRight size={16} />
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
