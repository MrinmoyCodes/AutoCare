import { useState } from 'react';
import { Plus, Pencil, Trash2, Check, Globe, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { IMAGES } from '../assets';
import { formatDate } from '../utils/helpers';
import { resolveImageSrc } from '../utils/imageResolver';
import Button from '../components/Button';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';

const BLOG_IMAGE_PRESETS = [
  { label: 'Workshop Floor', url: IMAGES.blogWorkshop },
  { label: 'Engine Oil Care', url: IMAGES.serviceOil },
  { label: 'Brake Inspection', url: IMAGES.serviceBrake },
  { label: 'Diagnostic Bay', url: IMAGES.blogGarage },
  { label: 'Car on Lift', url: IMAGES.blogRepair },
  { label: 'Wheel & Tire Care', url: IMAGES.serviceTire },
];

const EMPTY_POST = {
  title: '',
  category: 'Maintenance',
  author: 'Rajesh Nair',
  readTime: '4 min read',
  image: IMAGES.blogWorkshop,
  excerpt: '',
  content: '',
  published: true,
};

export default function ManageBlog() {
  const {
    blogPosts,
    settings,
    addBlogPost,
    updateBlogPost,
    deleteBlogPost,
    showToast,
  } = useApp();

  useDocumentTitle(`Manage Blog Posts | ${settings.companyName} Admin`);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_POST);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_POST);
    setModalOpen(true);
  };

  const openEdit = (post) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      category: post.category,
      author: post.author,
      readTime: post.readTime || '4 min read',
      image: post.image,
      excerpt: post.excerpt,
      content: post.content,
      published: post.published !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.excerpt.trim() || !form.content.trim()) {
      showToast('Please enter title, excerpt, and article content.', 'error');
      return;
    }
    try {
      if (editingId) {
        await updateBlogPost(editingId, form);
      } else {
        await addBlogPost(form);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('[ManageBlog] Save failed:', err);
      showToast('Could not save blog article to Firestore.', 'error');
    }
  };

  return (
    <div className="card">
      <div className="admin-toolbar">
        <div>
          <h3 style={{ fontSize: '1.2rem' }}>Blog Articles ({blogPosts.length})</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Write, edit, publish, unpublish, or remove car care blog posts.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus size={17} /> New Blog Post
        </Button>
      </div>

      <div className="table-responsive desktop-only-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Article</th>
              <th>Category</th>
              <th>Author</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogPosts.map((post) => {
              const isPub = post.published !== false;
              return (
                <tr key={post.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src={resolveImageSrc(post.image, post.imageKey, IMAGES.blogWorkshop)}
                        alt={post.title}
                        style={{ width: 64, height: 44, borderRadius: 8, objectFit: 'cover' }}
                      />
                      <div style={{ fontWeight: 600, maxWidth: 300 }}>{post.title}</div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge--info">{post.category}</span>
                  </td>
                  <td style={{ fontSize: '0.86rem' }}>{post.author}</td>
                  <td style={{ fontSize: '0.84rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{formatDate(post.date)}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => updateBlogPost(post.id, { published: !isPub })}
                      className={`badge ${isPub ? 'badge--success' : 'badge--warning'}`}
                      style={{ border: 'none', cursor: 'pointer' }}
                    >
                      {isPub ? <Globe size={13} /> : <EyeOff size={13} />}
                      {isPub ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td>
                    <div className="admin-action-btns">
                      <button type="button" className="icon-btn" title="Edit post" onClick={() => openEdit(post)}>
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        title="Delete post"
                        onClick={() => setDeleteTarget(post)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mobile-only-cards">
        {blogPosts.map((post) => {
          const isPub = post.published !== false;
          return (
            <div key={post.id} className="mobile-record-card">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img
                  src={resolveImageSrc(post.image, post.imageKey, IMAGES.blogWorkshop)}
                  alt={post.title}
                  style={{ width: 68, height: 50, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <span className="badge badge--info" style={{ marginBottom: 4 }}>{post.category}</span>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', lineHeight: 1.3 }}>{post.title}</div>
                </div>
              </div>
              <div className="mobile-record-card__head">
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {post.author} &bull; {formatDate(post.date)}
                </span>
                <button
                  type="button"
                  onClick={() => updateBlogPost(post.id, { published: !isPub })}
                  className={`badge ${isPub ? 'badge--success' : 'badge--warning'}`}
                  style={{ border: 'none', cursor: 'pointer' }}
                >
                  {isPub ? <Globe size={13} /> : <EyeOff size={13} />}
                  {isPub ? 'Published' : 'Draft'}
                </button>
              </div>
              <div className="mobile-record-card__actions">
                <Button variant="outline-navy" size="sm" onClick={() => openEdit(post)}>
                  <Pencil size={14} /> Edit
                </Button>
                <button
                  type="button"
                  className="icon-btn icon-btn--danger"
                  style={{ marginLeft: 'auto' }}
                  title="Delete post"
                  onClick={() => setDeleteTarget(post)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Blog Post' : 'Create Blog Post'}
        footer={
          <>
            <Button variant="outline-navy" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave}>
              <Check size={16} /> {editingId ? 'Update Post' : 'Publish Post'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>Article Title *</label>
            <input
              type="text"
              className="form-control"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                className="form-control"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Author Name</label>
              <input
                type="text"
                className="form-control"
                value={form.author}
                onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label>Read Time</label>
              <input
                type="text"
                className="form-control"
                value={form.readTime}
                onChange={(e) => setForm((f) => ({ ...f, readTime: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Cover Image Preset</label>
              <select
                className="form-control"
                value=""
                onChange={(e) => {
                  if (e.target.value) setForm((f) => ({ ...f, image: e.target.value }));
                }}
              >
                <option value="">Choose preset image...</option>
                {BLOG_IMAGE_PRESETS.map((p) => (
                  <option key={p.label} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              className="form-control"
              value={form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>Short Excerpt *</label>
            <textarea
              rows={2}
              className="form-control"
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label>Full Article Content *</label>
            <textarea
              rows={5}
              className="form-control"
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              required
            />
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.88rem' }}>
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
            />
            <span>Published (visible on public Blog page)</span>
          </label>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteBlogPost(deleteTarget.id);
        }}
        title="Delete Blog Post"
        message={`Delete article "${deleteTarget?.title}"?`}
        confirmLabel="Delete Post"
      />
    </div>
  );
}
