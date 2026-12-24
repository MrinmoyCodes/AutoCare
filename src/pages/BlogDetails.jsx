import { useParams, Link } from 'react-router-dom';
import { User, Calendar, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatDate } from '../utils/helpers';
import { resolveImageSrc } from '../utils/imageResolver';
import { IMAGES } from '../assets';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';

export default function BlogDetails() {
  const { slug } = useParams();
  const { blogPosts, settings } = useApp();

  const post = blogPosts.find((p) => p.slug === slug && p.published !== false);

  useDocumentTitle(
    post ? `${post.title} | ${settings.companyName}` : `Article Not Found | ${settings.companyName}`,
    post?.excerpt || 'AutoCare automotive maintenance guide.'
  );

  if (!post) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', padding: '48px 24px' }}>
            <h2 style={{ marginBottom: 10 }}>Article Not Found</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              This article may have been unpublished or moved. Browse our latest automotive tips below.
            </p>
            <Button to="/blog">Back to Blog</Button>
          </div>
        </div>
      </section>
    );
  }

  const related = blogPosts
    .filter((p) => p.published !== false && p.id !== post.id)
    .slice(0, 3);

  const paragraphs = String(post.content || '').split('\n\n').filter(Boolean);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Blog', to: '/blog' },
              { label: post.category },
            ]}
          />
          <span className="badge badge--warning" style={{ marginBottom: 12 }}>
            {post.category}
          </span>
          <h1 style={{ maxWidth: 820 }}>{post.title}</h1>
          <div className="blog-card__meta" style={{ color: 'rgba(255,255,255,0.82)', marginTop: 12, marginBottom: 0 }}>
            <span><User size={14} /> {post.author}</span>
            <span><Calendar size={14} /> {formatDate(post.date)}</span>
            <span><Clock size={14} /> {post.readTime || '4 min read'}</span>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <article className="card" style={{ maxWidth: 880, margin: '0 auto', padding: 0, overflow: 'hidden' }}>
            <img
              src={resolveImageSrc(post.image, post.imageKey, IMAGES.blogWorkshop)}
              alt={post.title}
              style={{ width: '100%', maxHeight: 440, objectFit: 'cover' }}
            />
            <div className="blog-article-body">
              <p
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 500,
                  color: 'var(--navy-primary)',
                  paddingBottom: 18,
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: 22,
                }}
              >
                {post.excerpt}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: '0.96rem', lineHeight: 1.8, color: 'var(--text-dark)' }}>
                {paragraphs.map((para, i) => (
                  <p key={i} style={{ whiteSpace: 'pre-line' }}>
                    {para}
                  </p>
                ))}
              </div>

              <div
                style={{
                  marginTop: 32,
                  paddingTop: 22,
                  borderTop: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <Button to="/blog" variant="outline-navy">
                  <ArrowLeft size={16} /> Back to All Articles
                </Button>
                <Button to="/book-service">
                  Book a Service <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </article>

          {/* Related Articles */}
          {related.length > 0 && (
            <div style={{ marginTop: 52 }}>
              <div className="section-header">
                <div>
                  <span className="eyebrow">KEEP READING</span>
                  <h2 className="section-title">Related Car Care Articles</h2>
                </div>
              </div>
              <div className="blog-grid-3">
                {related.map((item) => (
                  <article key={item.id} className="blog-card">
                    <div className="blog-card__media">
                      <img src={resolveImageSrc(item.image, item.imageKey, IMAGES.blogWorkshop)} alt={item.title} className="blog-card__img" loading="lazy" />
                      <span className="blog-card__badge">{item.category}</span>
                    </div>
                    <div className="blog-card__body">
                      <div className="blog-card__meta">
                        <span><User size={13} /> {item.author}</span>
                        <span><Calendar size={13} /> {formatDate(item.date)}</span>
                      </div>
                      <h3>
                        <Link to={`/blog/${item.slug}`}>{item.title}</Link>
                      </h3>
                      <Link to={`/blog/${item.slug}`} className="blog-card__readmore">
                        Read Article <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
