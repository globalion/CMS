import React, { useState } from 'react';
import './setting.css';
import UsersPermissions from '../pages/UsersPermissions';

const TABS = [
  { label: 'General', key: 'general' },
  { label: 'Security', key: 'security' },
  { label: 'Users & Permissions', key: 'users' },
  { label: 'API Keys', key: 'api' },
];

const LANGUAGES = ['English', 'Spanish', 'French', 'German'];
const DATE_FORMATS = ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'];
const TIME_FORMATS = ['12-hour', '24-hour'];

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [siteName, setSiteName] = useState('My CMS Site');
  const [siteDesc, setSiteDesc] = useState('A modern content management system built with React.');
  const [siteUrl, setSiteUrl] = useState('https://example.com');
  const [language, setLanguage] = useState('English');
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY');
  const [timeFormat, setTimeFormat] = useState('12-hour');
  const [enableComments, setEnableComments] = useState(true);
  const [moderateComments, setModerateComments] = useState(true);
  const [enableAutosave, setEnableAutosave] = useState(true);
  const [thumbSize, setThumbSize] = useState('150x150');
  const [mediumSize, setMediumSize] = useState('300x300');
  const [largeSize, setLargeSize] = useState('800x800');
  const [maxUpload, setMaxUpload] = useState('10');
  const [autoOptimize, setAutoOptimize] = useState(true);
  const [responsiveImages, setResponsiveImages] = useState(true);
  const [cacheDuration, setCacheDuration] = useState('60');
  const [enableRevisions, setEnableRevisions] = useState(true);
  const [revisionCount, setRevisionCount] = useState('10');

  const handleSave = (e) => {
    e.preventDefault();
    // Placeholder for save logic
    alert('Settings saved!');
  };

  return (
    <div className="settings-page">
      <h2 className="settings-title">Settings</h2>
      <div className="settings-card">
        <div className="settings-tabs">
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={activeTab === tab.key ? 'settings-tab active' : 'settings-tab'}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="settings-content">
          {activeTab === 'general' && (
            <form className="settings-form" onSubmit={handleSave}>
              <div className="settings-section">
                <div className="settings-section-title">Site Information</div>
                <label className="settings-label">Site Name
                  <input className="settings-input" value={siteName} onChange={e => setSiteName(e.target.value)} />
                </label>
                <label className="settings-label">Site Description
                  <textarea className="settings-textarea" value={siteDesc} onChange={e => setSiteDesc(e.target.value)} />
                </label>
                <label className="settings-label">Site URL
                  <input className="settings-input" value={siteUrl} onChange={e => setSiteUrl(e.target.value)} />
                </label>
              </div>
              <div className="settings-section">
                <div className="settings-section-title">Content Settings</div>
                <label className="settings-label">Default Language
                  <select className="settings-input" value={language} onChange={e => setLanguage(e.target.value)}>
                    {LANGUAGES.map(lang => <option key={lang}>{lang}</option>)}
                  </select>
                </label>
                <label className="settings-label">Date Format
                  <select className="settings-input" value={dateFormat} onChange={e => setDateFormat(e.target.value)}>
                    {DATE_FORMATS.map(fmt => <option key={fmt}>{fmt}</option>)}
                  </select>
                </label>
                <label className="settings-label">Time Format
                  <select className="settings-input" value={timeFormat} onChange={e => setTimeFormat(e.target.value)}>
                    {TIME_FORMATS.map(fmt => <option key={fmt}>{fmt}</option>)}
                  </select>
                </label>
                <div className="settings-switch-group">
                  <label className="settings-switch-label">
                    Enable comments on pages
                    <span className="settings-switch">
                      <input type="checkbox" checked={enableComments} onChange={() => setEnableComments(v => !v)} />
                      <span className="settings-slider"></span>
                    </span>
                  </label>
                  <label className="settings-switch-label">
                    Moderate comments before publishing
                    <span className="settings-switch">
                      <input type="checkbox" checked={moderateComments} onChange={() => setModerateComments(v => !v)} />
                      <span className="settings-slider"></span>
                    </span>
                  </label>
                  <label className="settings-switch-label">
                    Enable autosave for content editing
                    <span className="settings-switch">
                      <input type="checkbox" checked={enableAutosave} onChange={() => setEnableAutosave(v => !v)} />
                      <span className="settings-slider"></span>
                    </span>
                  </label>
                </div>
                <div className="settings-actions">
                  <button className="settings-save-btn" type="submit">Save Content Settings</button>
                </div>
              </div>
              <div className="settings-section">
                <div className="settings-section-title">Media Settings</div>
                <div className="settings-media-grid">
                  <div>
                    <label className="settings-label">Thumbnail Size
                      <input className="settings-input" value={thumbSize} onChange={e => setThumbSize(e.target.value)} />
                    </label>
                  </div>
                  <div>
                    <label className="settings-label">Medium Size
                      <input className="settings-input" value={mediumSize} onChange={e => setMediumSize(e.target.value)} />
                    </label>
                  </div>
                  <div>
                    <label className="settings-label">Large Size
                      <input className="settings-input" value={largeSize} onChange={e => setLargeSize(e.target.value)} />
                    </label>
                  </div>
                  <div>
                    <label className="settings-label">Max Upload Size (MB)
                      <input className="settings-input" value={maxUpload} onChange={e => setMaxUpload(e.target.value)} />
                    </label>
                  </div>
                </div>
                <div className="settings-switch-group">
                  <label className="settings-switch-label">
                    Enable automatic image optimization
                    <span className="settings-switch">
                      <input type="checkbox" checked={autoOptimize} onChange={() => setAutoOptimize(v => !v)} />
                      <span className="settings-slider"></span>
                    </span>
                  </label>
                  <label className="settings-switch-label">
                    Generate responsive image sizes
                    <span className="settings-switch">
                      <input type="checkbox" checked={responsiveImages} onChange={() => setResponsiveImages(v => !v)} />
                      <span className="settings-slider"></span>
                    </span>
                  </label>
                </div>
                <div className="settings-actions">
                  <button className="settings-save-btn" type="button">Save Media Settings</button>
                </div>
              </div>
              <div className="settings-section">
                <div className="settings-section-title">Advanced Settings</div>
                <label className="settings-label">Cache Duration (minutes)
                  <input className="settings-input" value={cacheDuration} onChange={e => setCacheDuration(e.target.value)} />
                </label>
                <div className="settings-switch-group">
                  <label className="settings-switch-label">
                    Enable content revisions
                    <span className="settings-switch">
                      <input type="checkbox" checked={enableRevisions} onChange={() => setEnableRevisions(v => !v)} />
                      <span className="settings-slider"></span>
                    </span>
                  </label>
                </div>
                <label className="settings-label">Number of revisions to keep
                  <input className="settings-input" value={revisionCount} onChange={e => setRevisionCount(e.target.value)} />
                </label>
                <div className="settings-actions" style={{ flexDirection: 'column', gap: '12px' }}>
                  <button className="settings-advanced-btn" type="button">Save Advanced Settings</button>
                  <button className="settings-save-btn" type="button">Save General Settings</button>
                </div>
              </div>
            </form>
          )}
          {activeTab === 'users' && (
            <UsersPermissions />
          )}
          {activeTab !== 'general' && activeTab !== 'users' && (
            <div className="settings-placeholder">Coming soon...</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
