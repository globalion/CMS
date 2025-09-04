import React, { useState } from 'react';
import { FaArrowLeft, FaSearch, FaClock, FaThLarge, FaImage, FaImages, FaVideo, FaRegFileAlt, FaTable, FaUpload, FaInfoCircle } from 'react-icons/fa';
import PropTypes from 'prop-types';
import './pages.css';
import FeaturedImage from './FeaturedImage';
import SEOCard from './SEOCard';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const tabList = [
  { label: 'Content', key: 'content' },
  { label: 'Page Components', key: 'components' },
  { label: 'SEO', key: 'seo', icon: <FaSearch style={{marginRight: 6, fontSize: 15}} /> },
  { label: 'History', key: 'history', icon: <FaClock style={{marginRight: 6, fontSize: 15}} /> },
];

const quillModules = {
  toolbar: [
    [{ 'header': [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'align': [] }],
    ['blockquote', 'code-block'],
    ['link', 'image'],
    ['clean']
  ]
};

const CreatePage = ({ onBack }) => {
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    status: 'Draft',
    visibility: 'Public',
  });
  const [activeTab, setActiveTab] = useState('content');
  const [editorValue, setEditorValue] = useState('');
  const [seoTab, setSeoTab] = useState('meta');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDesc, setMetaDesc] = useState('');
  const [metaKeywords, setMetaKeywords] = useState('');
  const [canonicalUrl, setCanonicalUrl] = useState('https://example.com/');

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  // Word and char count for Quill content
  const plainText = editorValue.replace(/<[^>]+>/g, '').trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const charCount = plainText.length;

  return (
    <div className="create-page-container">
      <div className="create-page-header">
        <FaArrowLeft className="create-page-back" onClick={onBack} style={{cursor:'pointer'}} />
        <h2>Create New Page</h2>
      </div>
      <div className="create-page-main" style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start' }}>
        <div className="create-page-main-left" style={{ flex: 2, minWidth: 0 }}>
          {/* Main form card at the top */}
          <form className="create-page-form">
            <div className="create-page-card">
              <label className="create-page-label">Page Title</label>
              <input
                className="create-page-input"
                type="text"
                name="title"
                placeholder="Enter page title"
                value={form.title}
                onChange={handleChange}
              />
              <label className="create-page-label">URL Slug</label>
              <div className="create-page-row">
                <input
                  className="create-page-input"
                  type="text"
                  value="https://example.com/"
                  disabled
                  style={{ width: 180, marginRight: 8 }}
                />
                <input
                  className="create-page-input"
                  type="text"
                  name="slug"
                  placeholder="page-slug"
                  value={form.slug}
                  onChange={handleChange}
                  style={{ flex: 1 }}
                />
              </div>
              <label className="create-page-label">Excerpt</label>
              <textarea
                className="create-page-input"
                name="excerpt"
                placeholder="Brief description for SEO and listings"
                value={form.excerpt}
                onChange={handleChange}
                rows={4}
              />
            </div>
          </form>
          {/* Tab bar and tab content below the form card */}
          <div className="page-editor-tabs" style={{margin:'2.5rem 0 0 0'}}>
            {tabList.map(t => (
              <button
                key={t.key}
                className={`page-editor-tab${activeTab === t.key ? ' page-editor-tab-active' : ''}`}
                onClick={() => setActiveTab(t.key)}
              >
                {t.icon}{t.label}
              </button>
            ))}
          </div>
          <div className="page-editor-content">
            {activeTab === 'content' && (
              <div className="editor-card quill-editor-card">
                <ReactQuill value={editorValue} onChange={setEditorValue} placeholder="Start writing..." modules={quillModules} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8, color: '#888', fontSize: 14 }}>
                  {wordCount} words | {charCount} chars
                </div>
              </div>
            )}
            {activeTab === 'components' && (
              <div className="components-card">
                <div className="components-toolbar">
                  <button className="components-btn"><FaThLarge /> Row</button>
                  <button className="components-btn"><FaImage /> Image</button>
                  <button className="components-btn"><FaImages /> Gallery</button>
                  <button className="components-btn"><FaVideo /> Video</button>
                  <button className="components-btn"><FaRegFileAlt /> Text Block</button>
                  <button className="components-btn"><FaTable /> Table</button>
                </div>
                <div className="components-dropzone">
                  <FaUpload className="components-dropzone-icon" />
                  <div className="components-dropzone-text">Drag components here or click a component above to add</div>
                </div>
              </div>
            )}
            {activeTab === 'seo' && (
              <div className="seo-meta-card">
                <div className="seo-meta-tabs">
                  <button className={`seo-meta-tab${seoTab === 'meta' ? ' seo-meta-tab-active' : ''}`} onClick={() => setSeoTab('meta')}>Metadata Editor</button>
                  <button className={`seo-meta-tab${seoTab === 'preview' ? ' seo-meta-tab-active' : ''}`} onClick={() => setSeoTab('preview')}>Preview</button>
                </div>
                {seoTab === 'meta' && (
                  <div className="seo-meta-content">
                    <div className="seo-meta-title">Search Engine Optimization</div>
                    <div className="seo-meta-desc">Optimize how your page appears in search engines</div>
                    <label className="seo-meta-label">Meta Title</label>
                    <input className="seo-meta-input" type="text" value={metaTitle} onChange={e => setMetaTitle(e.target.value)} placeholder="" />
                    <div className="seo-meta-helper">Defaults to page title</div>
                    <label className="seo-meta-label">Meta Description</label>
                    <textarea className="seo-meta-input" value={metaDesc} onChange={e => setMetaDesc(e.target.value)} placeholder="Enter a description of your page" />
                    <div className="seo-meta-helper">Defaults to page excerpt</div>
                    <label className="seo-meta-label">Meta Keywords</label>
                    <input className="seo-meta-input" type="text" value={metaKeywords} onChange={e => setMetaKeywords(e.target.value)} placeholder="keyword1, keyword2, keyword3" />
                    <div className="seo-meta-helper">Comma separated list of keywords (less impactful for SEO now)</div>
                    <label className="seo-meta-label">Canonical URL</label>
                    <input className="seo-meta-input" type="text" value={canonicalUrl} onChange={e => setCanonicalUrl(e.target.value)} placeholder="https://example.com/" />
                    <div className="seo-meta-helper">The definitive URL for this page (helps prevent duplicate content issues)</div>
                  </div>
                )}
                {seoTab === 'preview' && (
                  <div className="seo-meta-content">Preview Placeholder</div>
                )}
              </div>
            )}
            {activeTab === 'history' && (
              <div className="history-card">
                <div className="history-empty">
                  <FaInfoCircle className="history-empty-icon" />
                  <div>
                    <div className="history-empty-title">No history available</div>
                    <div className="history-empty-desc">Version history will be available after saving this page for the first time.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="create-page-main-right" style={{ flex: 1, minWidth: 320, maxWidth: 400 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
            <div className="create-page-status-card">
              <div className="create-page-status-title">Status & Visibility</div>
              <label className="create-page-label">Status</label>
              <select
                className="create-page-select"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
              </select>
              <label className="create-page-label" style={{ marginTop: 16 }}>Visibility</label>
              <div className="create-page-radio-group">
                <label className="create-page-radio-label">
                  <input
                    type="radio"
                    name="visibility"
                    value="Public"
                    checked={form.visibility === 'Public'}
                    onChange={handleChange}
                    className="create-page-radio"
                  />
                  Public
                </label>
                <label className="create-page-radio-label">
                  <input
                    type="radio"
                    name="visibility"
                    value="Private"
                    checked={form.visibility === 'Private'}
                    onChange={handleChange}
                    className="create-page-radio"
                  />
                  Private
                </label>
                <label className="create-page-radio-label">
                  <input
                    type="radio"
                    name="visibility"
                    value="Password Protected"
                    checked={form.visibility === 'Password Protected'}
                    onChange={handleChange}
                    className="create-page-radio"
                  />
                  Password Protected
                </label>
              </div>
            </div>
            <FeaturedImage />
            <SEOCard />
            <div className="page-attributes-card">
              <div className="page-attributes-title">Page Attributes</div>
              <label className="page-attributes-label">Template</label>
              <select className="page-attributes-select" defaultValue="default">
                <option value="default">Default Template</option>
              </select>
              <label className="page-attributes-label" style={{marginTop:12}}>Parent Page</label>
              <select className="page-attributes-select" defaultValue="">
                <option value="" disabled>Select parent page</option>
              </select>
            </div>
            <div className="page-actions">
              <button className="page-action-btn cancel">Cancel</button>
              <button className="page-action-btn draft">Save Draft</button>
              <button className="page-action-btn publish">Publish</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

CreatePage.propTypes = {
  onBack: PropTypes.func,
};

export default CreatePage; 